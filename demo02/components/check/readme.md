<!--
 * @Descripttion: 
 * @version: 
 * @Author: Ghost
 * @Date: 2020-08-18 23:08:33
 * @LastEditors: Ghost
 * @LastEditTime: 2020-08-19 11:23:10
-->
使用check组件方法
<check bind:traCheckedNum="checkNum" id="check"></check>

在父组件加上这两个函数 然后在备注同意或者拒绝那里进行相应的操作  btn是封装的一个函数，用于查询有没有权限，如果已经授权，则直接返回true，否则将调起授权页面，然后在checkNum函数相应位置进行同意或者拒绝相应的操作


  checkNum: function (e) {
    console.log(e.detail.data);
    if(e.detail.data==true){
       //点击了同意  导航到下一页面
       wx.navigateTo({
         url: '/pages/search/index',
       })
    }else{
       //点击了拒绝  不导航到下一页面
       console.log("您拒绝了授权");
    }
 },

async btn(url){
    var tmp=await this.selectComponent("#check").test();
    if(tmp==true){
       //验证通过  导航到下一页面
       console.log("验证通过");
       wx.navigateTo({
         //url: '/pages/search/index',
         url:url
       })
    }else{
      console.log("验证不通过");
   }
 }
