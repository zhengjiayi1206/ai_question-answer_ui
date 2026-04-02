<template>
    <div class="resume">
        <div class="basic_info">
            <div class="left_info">
                <h1 class="name">郑佳毅</h1>
            </div>
            <div class="right_info">
                <img src="/selfish.jpg" class="avatar">
            </div>
        </div>
        <hr class="divider" />
        <div class="detail-info">
            <div>
                <h2>基本信息</h2>
            </div>
            <div>
                <h2>个人履历</h2>
            </div>
        </div>
    </div>
</template>

<script lang="ts" setup name="Resume">

</script>

<style>
html, body{
    margin:0;
    padding:0;
    height:100%;
}
.resume{
    position: relative;
    width: 80vw;
    min-height: 100vh;
    background-color: rgb(255, 240, 221);
    margin: 0;
    left:50%;
    transform:translateX(-50%);
}
.name{
    position:relative;
    top:20%;
    left:10%;

    margin: 0;
}
.avatar{
    margin:10px;
    width: 15vw;
}
.basic_info{
    display:grid;
    grid-template-columns: 1fr auto;
}
.left_info{
    position:relative;
    background-color: #A0522D;
}
.right_info{
    position:relative;
    background-color: #D2B48C;
    text-align: center;
    padding:2vw;
}
.divider{
    border:none;
    height: 2px;
    background-color: blueviolet;
    margin: 5px 5px;
}
.detail-info{
    display:grid;
    grid-template-columns: 1fr 1fr;
}
@media (max-width: 768px) {
    .resume {
        width: 100vw;
    }
}
</style>

