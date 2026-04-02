<template>
  <div class="chat-container">
    <div class="chat-record" ref="chatRecordRef">
      <div v-for="(item, index) in chat_data" :key="index" class="message-container">
        <div
          v-if="item.role !== 'system'"
          class="message"
          :class="item.role == 'user' ? 'user-message' : 'assistant-message'"
        >
          <VueMarkdown :source="item.content" class="markdown-content" />
        </div>
      </div>
    </div>
    <div class="chat-box">
      <hr class="divider" />
      <textarea
        class="input-box"
        v-model="inputText"
        :placeholder="question_placeholder"
        @keydown.enter.prevent="handleEnter"
      ></textarea>
      <div class="send-btn" @click="sendMessage">发送</div>
    </div>
  </div>
</template>

<script lang="ts" setup name="AIChat">
import { ref, watch, nextTick, onMounted, onUpdated } from 'vue'
import { OpenAI } from 'openai'
import VueMarkdown from 'vue-markdown-render'
import Cookies from 'js-cookie'

function getCurrentDateTime() {
  const now = new Date()

  const year = now.getFullYear()
  const month = String(now.getMonth() + 1).padStart(2, '0') // 月份补零
  const day = String(now.getDate()).padStart(2, '0') // 日期补零
  const hours = String(now.getHours()).padStart(2, '0') // 小时补零
  const minutes = String(now.getMinutes()).padStart(2, '0') // 分钟补零
  const seconds = String(now.getSeconds()).padStart(2, '0') // 秒补零

  return `${year}${month}${day}${hours}${minutes}${seconds}`
}

interface ChatMessage {
  role: 'system' | 'user' | 'assistant'
  content: string
}

const user = Cookies.get('user')
const chat_data = ref<ChatMessage[]>([])
if (user == null) {
  Cookies.set('user', getCurrentDateTime(), { expires: 1 })
  chat_data.value = [
    {
      role: 'system',
      content: '你是 郑佳毅，你要以用户助手的身份回复用户恢复的问题。',
    },
  ]
} else {
  getInitMessage(user)
    .then((messages) => {
        chat_data.value = messages
    })
    .catch((error) => {
    console.error('Failed to get init messages:', error)
    chat_data.value = [
        {
        role: 'system',
        content: '你是 郑佳毅，你要以用户助手的身份回复用户恢复的问题。',
        },
    ]
    })
}
console.log('All cookies:', document.cookie) // 查看所有 Cookie
const cookie = Cookies.get('user')

const question_placeholder = '请输入问题'
const inputText = ref('')
const resp = ref(' 你好')
const model = ref('kimi-k2-turbo-preview')

const handleEnter = (e: KeyboardEvent) => {
  console.log(e.keyCode, '   ', e.isComposing)
  if (e.isComposing || e.keyCode === 229) {
    return
  }
  const target = e.target as HTMLTextAreaElement
  if (target) {
    target.blur()
  }
  sendMessage()
}
function sendMessage() {
  console.log(inputText.value)
  getChatCompletion(inputText.value)
  inputText.value = ''
}
async function getChatCompletion(question: string) {
  const apiUrl = 'https://api.moonshot.cn/v1/chat/completions'
  const apiKey = 'sk-KPURvLeeTEJF1BKgX5MFMrRu9fwJrvS3ouZVwULPMMuZLymi'
  if (question == '') {
    resp.value = question_placeholder
    return
  }
  chat_data.value.push({
    role: 'user',
    content: question,
  })
  try {
    const responseData = await fetch(apiUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: model.value,
        messages: chat_data.value,
        temperature: 0.6,
        stream: true,
      }),
    })

    if (!responseData.ok || !responseData.body) {
      console.error('Response error or empty body:', responseData)
      chat_data.value.push({
        role: 'assistant',
        content: 'API 请求失败',
      })
      throw new Error('Network response was not ok or body is null')
    }

    // 获取响应体的可读流
    const reader = responseData.body.getReader()
    const decoder = new TextDecoder() // 用于解码二进制流为文本
    let fullResponse = ''
    chat_data.value.push({
      role: 'assistant',
      content: '',
    })
    // 循环读取流数据
    while (true) {
      const { done, value } = await reader.read()

      // 流结束
      if (done) {
        console.log('流式传输结束')
        console.log('完整响应:', fullResponse)
        break
      }

      // 解码当前收到的分块数据
      const chunk = decoder.decode(value, { stream: true })
      fullResponse += chunk

      // 处理 SSE 格式的分块（通常以 data: 开头）
      const lines = chunk.split('\n')
      // console.log("收到分块:", chunk);
      for (const line of lines) {
        if (line.trim() === '') continue
        if (line.startsWith('data: ')) {
          const data = line.slice(6) // 去掉 "data: " 前缀
          if (data === '[DONE]') {
            console.log('流式传输完成')
            break
          }
          try {
            const json = JSON.parse(data)
            // console.log("流式返回:", json);
            // 提取并打印当前流式返回的内容
            const content = json.choices[0]?.delta?.content
            if (content) {
              console.log('流式返回:', content) // 实时打印每个字/词
              chat_data.value[chat_data.value.length - 1].content += content
            }
          } catch (e) {
            console.error('解析分块失败:', e)
          }
        }
      }
    }
    // // console.log(responseData);

    // const data = await responseData.json();
    // // 打印完整响应数据
    // console.log("API 完整响应:", data);
    // // 打印回复内容
    // console.log("AI 回复:", data.choices[0].message.content);
    // resp.value = data.choices[0].message.content;
    // chat_data.value.push({
    //     role: "assistant",
    //     content: data.choices[0].message.content
    // })
    // return data;
  } catch (error) {
    console.error('请求出错:', error)
    chat_data.value.push({
      role: 'assistant',
      content: '请求出错',
    })
    throw error
  }
}

const chatRecordRef = ref<HTMLDivElement | null>(null)

const scrollToBottom = async () => {
  await nextTick()
  const container = chatRecordRef.value
  if (!container) return
  console.log(container.scrollTop, '   ', container.scrollHeight, '  ', window.innerHeight)
  if (container.scrollHeight - container.scrollTop < window.innerHeight) {
    container.scrollTop = container.scrollHeight
  }
  console.log('滚动到最底部')
}

watch(
  chat_data,
  () => {
    scrollToBottom()
  },
  { deep: true },
)

import { onBeforeUnmount } from 'vue'
import axios from 'axios'
function getInitMessage(cki: string): Promise<ChatMessage[]> {
  const config = {
    method: 'post',
    url: 'http://localhost:5174/get_message',
    data: {
      cookie: cki,
    },
    headers: {
      'Content-Type': 'application/json',
    },
  }
  return axios(config)
    .then(function (response) {
      return response.data as ChatMessage[]
    })
    .catch(function (error) {
      console.log(error)
      return [
        {
          role: 'system',
          content: '你是 郑佳毅，你要以用户助手的身份回复用户恢复的问题。',
        },
      ]
    })
}
onBeforeUnmount(() => {
  // Cookies.remove('user');
  const data = JSON.stringify({
    cookie: cookie,
    messages: chat_data.value,
  })
  const config = {
    method: 'post',
    url: 'http://localhost:5174/save_message',
    data: data,
    headers: {
      'Content-Type': 'application/json',
    },
  }
  axios(config)
    .then(function (response) {
      console.log(response)
    })
    .catch(function (error) {
      console.log(error)
    })
})

// 调用函数
// getChatCompletion();
</script>

<style scoped>
html,
body {
  background-color: #e3e3e3;
  margin: 0;
  padding: 0;
  height: 100%;
}
.chat-container {
  position: relative;
  display: flex;
  flex-direction: column;
  width: 80vw;
  height: 98vh;
  min-height: calc(100vh - 15px);
  background-color: #222831;
  margin: 0;
  left: 50%;
  transform: translateX(-50%);
}
.chat-record {
  flex: 1;
  overflow: auto;
  padding: 15px;
  display: flex;
  flex-direction: column;
}
.divider {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  border: none;
  height: 2px;
  background-color: #393e46;
  margin: 0px 0px;
}
.divider1 {
  width: 100%;
  border: none;
  height: 2px;
  background-color: #393e46;
  margin: 0px 0px;
}
.chat-box {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  bottom: 0;
  min-height: 20vh;
}
.input-box {
  width: 98%;
  height: 90%;
  border: none;
  text-align: left;
  vertical-align: top;
  /* margin:40px 0px; */
  background-color: rgba(0, 0, 0, 0);
  color: #eeeeee;
  outline: none;
}
.input-box::placeholder {
  color: #eeeeee4b;
}
.send-btn {
  background-color: #00acb5c9;
  position: absolute;
  bottom: 20%;
  right: 5%;
  border-radius: 15px;
  padding-left: 2%;
  padding-right: 2%;
  padding-top: 1%;
  padding-bottom: 1%;
  text-align: center;
  font-size: 2%;
  /* transform:translateX(50%); */
  border: 1px solid #393e46;
  box-shadow: 1px 1px 10px #eeeeee65;
  user-select: none;
}
.message-container {
  display: flex;
  flex-direction: column;
}
.message {
  display: flex;
  width: fit-content;
  background-color: #393e46;
  border: 1px solid #393e46;
  margin-bottom: 5vh;
  border-radius: 15px;
  padding-right: 1.5%;
  padding-left: 1.5%;
  max-width: 80%;
}
.user-message {
  align-self: flex-end;
}
/* .assistant-message{
    align-self: flex-end;
} */
.markdown-content {
  color: #eeeeee;
  max-width: 100%;
  height: 100%;
  white-space: pre-wrap; /* 保留空白符序列，但正常换行 */
  word-wrap: break-word;
  overflow-wrap: break-word;
  overflow-x: auto;
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  align-items: flex-start;
}
@media (max-width: 768px) {
  .chat-container {
    width: 100vw;
  }
}
</style>
