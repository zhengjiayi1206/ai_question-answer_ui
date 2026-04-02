<template>
    <router-view class="content"></router-view>
  <div class="fixed" @click="handleClick">
    <span class="fixed-content">{{ isChatMode ? '相册' : '智能问答' }}</span>
  </div>
</template>

<script lang="ts" setup name="App">
import Resume from './components/Resume.vue'
import AIChat from './pages/AIChat.vue'

import { ref } from 'vue'
import { RouterView, useRouter } from 'vue-router'

const router = useRouter()
const currentComponent = ref(AIChat)
const isChatMode = ref(true)
function handleClick() {
  if (isChatMode.value) {
    router.push('/photos')
  } else {
    router.push('/aichat')
  }
  isChatMode.value = !isChatMode.value
  console.log('切换到', isChatMode.value ? '智能问答' : '相册')
}
</script>
<style scoped>
.content {
    padding: 0;
    margin: 0;
}
.fixed {
  position: fixed;
  display: flex;
  align-items: center;
  justify-content: center;
  top: 70vh;
  left: 5vw;
  max-lines: 2;
  width: 2.5vw;
  height: 2.5vw;
  background-color: white;
  border: 0.15vw solid gray;
  border-radius: 20%;
  padding: 0.5vw;
  font-size: 1vw;
  transform: translate(-50%, -50%);
  box-shadow: 5px 5px 10px rgba(0, 0, 0, 0.1);
  transition:
    box-shadow 400ms,
    width 400ms,
    height 400ms,
    font-size 400ms;
}
.fixed-content {
  text-align: center;
  user-select: none; /* Standard syntax */
  cursor: pointer;
}
.fixed:hover {
  box-shadow: 10px 10px 20px rgba(0, 0, 0, 0.5);
  font-size: 1.2vw;
  width: 3vw;
  height: 3vw;
}

@media (max-width: 768px) {
  .fixed {
    left: 7vw;
    width: 3vh;
    height: 3vh;
    font-size: 1.5vh;
    padding: 1.5vh;
  }
  /* 取消 hover 效果 */
  .fixed:hover {
    box-shadow: none;
    font-size: 1.5vh;
    width: 3vh;
    height: 3vh;
  }
}
</style>
