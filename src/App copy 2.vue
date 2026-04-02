<template>
    <h1>
        你好！！！这是我第一次使用 css：：before,after
    </h1>
    <h2>
        <span>
        你好！！！这是我第一次使用 css：：before,after。你好！！！这是我第一次使用 css：：before,after。你好！！！这是我第一次使用 css：：before,after。
        </span>
    </h2>

</template> 

<script lang="ts">
</script>
<style>
html, body{
    margin:0;
    padding:0;
    height:100%;
    background-color: aliceblue;
}

h1{
    position:relative;
    width:max-content;
    padding:10px;
}
h1::after{
    background: linear-gradient(to right, rgb(128, 0, 81), yellow);
    content:'';
    width: 0%;
    border-radius: 5px;
    height: 10px;
    position:absolute;
    left:2%;
    bottom:0;
    transition: 100ms;
}

h1:hover::after{
    width:96%;
}

span{
    background:linear-gradient( to right, red, green) no-repeat right bottom;
    background-size: 0 2px;
    transition: background-size 300ms;
}
span:hover{
    background:linear-gradient( to right, red, green) no-repeat left bottom;
    background-size: 100% 2px;
}

</style>
