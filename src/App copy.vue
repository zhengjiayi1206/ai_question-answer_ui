<!-- <template>
    <FiveGame/>
    <FiveinaRow/>
</template> 

<script lang="ts">
    // js 或 ts
    import Person from './components/Person.vue';
    import CarInfo from './components/CarInfo.vue';
    import Name from './components/Name.vue';
    import FiveinaRow from './components/FiveinaRow.vue';
    import FiveGame from './components/FiveGame.vue';
    export default{
        name:'App',// 组件名称
        components:{Person, CarInfo, Name, FiveinaRow, FiveGame}

    }   
</script>
<style>
    /* 样式 */
    .app {
        background-color: #ddd;
        box-shadow: 0 0 10px;
        border-radius: 10px;
        padding: 20px;
    }
</style> -->


<template>
    <div class="fixed">
        <span class="fixed-content">喜欢吗</span>
    </div>
    <div class="container">
        <span class="content">你好！！！</span>
        <span class="text">！！！</span>
    </div>
    <div class="container">
        <span class="content">你好！！！</span>
        <span class="text">！！！</span>
    </div>
    <div class="container">
        <span class="content">你好！！！</span>
        <span class="text">！！！</span>
    </div>
    <div class="container">
        <span class="content">你好！！！</span>
        <span class="text">！！！</span>
    </div>
    <div class="container">
        <span class="content">你好！！！</span>
        <span class="text">！！！</span>
    </div>

</template> 

<script lang="ts">
</script>
<style>
html, body{
    margin:0;
    padding:0;
    height:100%;
}
.container{
    position:relative;
    width:80%;
    height:60vh;
    left:50%;
    transform:translate(-50%);
    background-color: cadetblue;
    margin-bottom: 20px;
}
.content{
    position:absolute;
    top:50%;
    transform:translateY(-50%);
    left:50%;
    transform:translateX(-50%);
}
.text{
    position:absolute;
    top:0%;
    left:0%;
}
.fixed{
    position:fixed;
    top:80vh;
    left:5vw;
    transform:translate(-50%,-50%);
    border-radius: 20px;
    border: 1px solid #454545;
    width:50px;
    height:50px;
}
.fixed-content{
    position:absolute;
    top:50%;
    left:50%;
    transform:translate(-50%,-50%);
    color: #912c2c;
    margin:0px;
    font-size: 12px;
}
</style>