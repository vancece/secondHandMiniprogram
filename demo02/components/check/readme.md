<!--
 * @Descripttion: 
 * @version: 
 * @Author: Ghost
 * @Date: 2020-08-18 23:08:33
 * @LastEditors: Ghost
 * @LastEditTime: 2020-08-18 23:19:14
-->
使用check组件方法
<check bind:traCheckedNum="checkNum" id="check"></check>

id="check"：设定一个id，以便在父组件调用子组件的**方法检查用户的权限，返回值是一个promise对象
使用：this.selectComponent("#check").xx().then(res=>{console.log(res.result);}); 解构promise对象获取返回值（xx是子组件的方法名）
        res.result有两个值，true代表用户已经授权，false代表没有授权
        当没有授权的时候就要传值给子组件以触发子组件的getInfo方法拉取授权页面

授权页面返回的结果：
bind:traCheckedNum="checkNum" ：绑定一个函数作为接受用户点击了允许还是拒绝的按钮结果
  checkNum: function (e) {
    console.log(e.detail.data)//e.detail.data的值有yes和no，yes代表用户点击了允许，no代表拒绝
 },


