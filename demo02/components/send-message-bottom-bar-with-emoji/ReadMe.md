!!!父组件加入此代码 调用到这个组件的父组件必须设置css!!!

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

!!!父组件加入此html代码，父组件html调用子组件
    
    <!--遮罩，点击的时候让子组件收起emoji菜单-->
     <view class="cf-bg" catchtap="tapBg" style="display:{{cfBg ? 'block' : 'none'}}"></view>
             <!--<button bindtap="clearInput">父组件的clearInput</button>-->
     <send-message-bar-with-emoji bind:cemojiCfBg="cemojiCfBg"
                                  bind:parentButtonTap="parentButtonTap" id="send-message-bar"
                                  bind:parentChangeBg="parentChangeBg"></send-message-bar-with-emoji>


!!!父组件加入此js代码

    data: {
            cfBg: false,
        },
和
    
    //父组件处理子组件按钮点击函数
        parentButtonTap: function (e) {
            console.log("父组件收到信息", e.detail.message);
        },
        //父组件处理子组件要求改变遮罩状态
        parentChangeBg:function(e) {
            console.log("父组件收到信息", e.detail.value);
            this.setData({
                cfBg: e.detail.value
            })
            if(this.data.cfBg) {
                console.log("父：遮罩开启")
            } else {
                console.log("父: 遮罩关闭");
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
        }

各个方法的作用看注释
