```json
"usingComponents": {
    "send-message-bar-with-emoji": "/components/send-message-bottom-bar-with-emoji/send-message-bottom-bar-with-emoji"
  }
```

!!!父组件加入此代码 调用到这个组件的父组件必须设置css!!!
```css
    page{
        padding-bottom: 100rpx;
    }
    .cf-bg {
      position: fixed;
      top: 0;
      left: 0;
      bottom: 0;
      right: 0;
      background-color: transparent;
      z-index: 99;
    }

```

!!!父组件加入此html代码，父组件html调用子组件

```html
<!--遮罩，点击的时候让子组件收起emoji菜单-->
<view class="cf-bg" catchtap="tapBg" style="display:{{cfBg ? 'block' : 'none'}}"></view>
        <!--<button bindtap="clearInput">父组件的clearInput</button>-->
<send-message-bar-with-emoji bind:cemojiCfBg="cemojiCfBg"
                             bind:parentButtonTap="parentButtonTap" id="send-message-bar"
                             bind:parentChangeBg="parentChangeBg" left-icon="favor"
                             bind:parentLeftIconPassed="parentLeftIconPassed" left-icon-changed="favorfill"
                             left-icon-changed-color="orange"></send-message-bar-with-emoji>
```
    

!!!父组件加入此js代码
  ```javascript

    data: {
            cfBg: false,
        },
```
和
    
  ```javascript
   //父组件处理子组件按钮点击函数
       parentButtonTap: function (e) {
           // console.log("父：组件收到按下按钮信息" + e.detail.message);
           //如果消息为空，设置聚焦
           if(!e.detail.message) {
               this.parentFocusInput();
           }
       },
       //父组件处理子组件要求改变遮罩状态
       parentChangeBg:function(e) {
           // console.log("父：收到改变遮罩信息", e.detail.value);
           this.setData({
               cfBg: e.detail.value
           })
           if(this.data.cfBg) {
               // console.log("父：遮罩开启")
           } else {
               // console.log("父: 遮罩关闭");
           }
       },
       //父组件调用id为send-message-bar的清除input方法
       clearInput: function () {
          // console.log(this.selectComponent("#send-message-bar").data);
           this.selectComponent("#send-message-bar").childClearInput();
       },
       //当遮罩被触碰到时
       tapBg: function () {
           console.log("父，遮罩被触碰");
           this.setData({
               cfBg: false
           });
           this.selectComponent("#send-message-bar").hideEmoji();
       },
       //子组件最左边的按钮按下时触发的事件
       parentLeftIconPassed: function (e) {
           // console.log("父：输入框最左边的按钮被按下");
           if(e.detail.isDefault) {
               // console.log("    是默认按钮");
           } else {
               // console.log("    不是默认按钮");
           }
   
           // console.log("父：切换最左边按钮样式")
           this.parentChangeLeftIcon();
       },
       //修改按钮状态
       parentChangeLeftIcon :function () {
           this.selectComponent("#send-message-bar").childChangeLeftIcon();
       },
       //聚焦于子组件上
       parentFocusInput: function () {
           console.log("父：调用子组件函数设置聚焦");
           this.selectComponent("#send-message-bar").setFocus();
       }
      //子组件的隐藏左边提示被触发
          parentHideLeftTips: function(){
              // console.log("父：子组件左边提示被隐藏");
          },
        //显示子组件左边提示
            parentShowLeftTips: function(tips) {
                this.selectComponent("#send-message-bar").childShowLeftTips(tips);
            },

//禁用发送按钮
    disableButton() {
        this.selectComponent('#send-message-bar').childDisableButton();
    },
//启用发送按钮
    ableButton(){
        this.selectComponent('#send-message-bar').childAbleButton();
    },
  ```


各个方法的作用看注释

## 修改图标
**参数left-icon=colorUI图标名字**
**参数left-icon-changed==colorUI图标名字 调用子组件函数后改变的图标名字**
**参数left-icon-changed-color="orange"图标颜色 调用子组件函数后改变的图标颜色**

```html
   <send-message-bar-with-emoji bind:cemojiCfBg="cemojiCfBg"
                                bind:parentButtonTap="parentButtonTap" id="send-message-bar"
                                bind:parentChangeBg="parentChangeBg" left-icon="favor"
                                bind:parentLeftIconPassed="parentLeftIconPassed" left-icon-changed="favorfill"
                                bind:parentHideLeftTips="parentHideLeftTips"
                                left-icon-changed-color="orange"></send-message-bar-with-emoji>                         
```
