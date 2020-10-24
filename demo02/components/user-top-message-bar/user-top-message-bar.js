Component({
    options: {
        styleIsolation: 'isolated'
    },
    properties: {
        userName: {
            type: String,
            value: '佚名'
        },
        studentIdentifying: {
            type: Boolean,
            value: false
        },
        bottomMessage: {
            type: String,
            value: '该用户什么信息都没有'
        },
        userHeadImageUrl: {
            type: String,
            value: 'https://ossweb-img.qq.com/images/lol/web201310/skin/big10004.jpg'
        }
    },
    data: {
        hideButton: false
    },
    methods: {
        buttonTap() {
          this.triggerEvent('parentChatButtonTap',{});
        },

        //隐藏按钮
        hideButton(){
            // console.log("子： 隐藏按钮");
            this.setData({
                hideButton: true
            });
        }
    }
});
