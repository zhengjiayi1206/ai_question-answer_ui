<template>
    <div class="chat-container">
        <div v-for="(photo, index) in photos" :key="index" class="photo-item">
            <div class="img-container">
                <img :src="`data:image/jpeg;base64,${photo.compressed_img}`" alt="Photos" class="img">
            </div>
        </div>
    </div>
    <div class="add_icon" @click="triggerFileSelect">
        <img src="/add.png" alt="Add" class="add"></img>
    </div>
    <input
        ref="fileInputRef"
        type="file"
        accept=".jpg"
        style="display: none"
        @change="handleFileSelect"
    />
</template> 

<script lang="ts" setup name="Photos">
    import { ref } from 'vue'
    import urlConfig from '@/config/urlConfig';

    interface GetPhotoResponse {
        status: string
        photos: PhotoInfo[]
    }

    interface PhotoInfo {
        img_path:string
        compressed_img: string
    }


    const photos = ref<PhotoInfo[]>([])

    async function loadingPhotos(){
        const response = await fetch(urlConfig.GET_PHOTO_URL, {
            method: 'GET',
        })
        if (!response.ok){
            throw new Error('加载失败')
        }
        const data:GetPhotoResponse = await response.json()
        photos.value = data.photos
        console.log(data)
        
    }
    loadingPhotos()

    const fileInputRef = ref<HTMLInputElement | null>(null);
    console.log(fileInputRef)

    const triggerFileSelect = () => {
        fileInputRef.value?.click();
    }   

    const handleFileSelect = async (event:Event) => {
        const input = event.target as HTMLInputElement
        if (!input.files || input.files.length === 0) return;
        const file = input.files[0]
        const isJpg = file.name.toLowerCase().endsWith('.jpg')
        if (!isJpg) {
            alert('请上传jpg格式的图片')
            return
        }
        const formData = new FormData();
        formData.append('file', file)

        try{
            const response = await fetch(urlConfig.UPLOAD_PHOTO_URL, {
                method: 'POST',
                body: formData,
            });
            if (!response.ok){
                throw new Error('上传失败')
            }
            const result = await response.json()
            console.log("上传成功", result);
            loadingPhotos()
        } catch (error) {
            console.error('上传出错:', error);
            alert("上传失败")
        } finally {
            input.value = '';
        }
    }


</script>

<style scoped>
.chat-container {
    position: relative;
    display: grid;
    width: 100vw;
    box-sizing: border-box;
    min-height: calc(100vh - 15px);
    background-color: #222831;
    margin: 0;
    left: 50%;
    gap: 1vw;
    padding:1vw;
    /* padding: 1vw 1vw 1vw 1vw; */
    transform: translateX(-50%);
    grid-template-columns: repeat(5, 1fr);
}
.photo-item{
    display: flex;
    align-items: center;
    justify-content: center;
    aspect-ratio: 1;
    background-color: rgb(40, 90, 134);
    overflow: hidden;
}
.img-container{
    display: flex;
    align-items: center;
    justify-content: center;
    aspect-ratio: 1;
    background-color: #ffffff;
    overflow: hidden;
}
.img{
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center;
    image-orientation: from-image;
}
.add_icon{
    position: fixed;
    width: 5vh;
    height: 5vh;
    bottom: 5vh;
    right: 5vh;
    background-color: #ffffff;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
}
.add{
    width: 80%;
    height: 80%;
    object-fit: cover;
    object-position: center;
}
@media (max-width: 920px) {
    .chat-container {
        grid-template-columns: repeat(4, 1fr);
    }
}
@media (max-width: 768px) {
    .chat-container {
        grid-template-columns: repeat(3, 1fr);
    }
}
@media (max-width: 480px) {
    .chat-container {
        grid-template-columns: repeat(2, 1fr);
    }
}
</style>
