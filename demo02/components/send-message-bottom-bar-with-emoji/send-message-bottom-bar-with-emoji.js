//
// * @FileName: send-message-bottom-bar-with-emoji
// * @FilePath: I:\WeiXin\ershougou\demo02\components\send-message-bottom-bar-with-emoji\send-message-bottom-bar-with-emoji.js
// * @Author: vancece
// * @Email: vancece@outlook.com
// * @CreatedTime: 2020/8/16 22:23
// * @LastChangeTime: 22:23
// * @Declaration: !!!非请勿动


Component({
    options: {
        styleIsolation: "apply-shared"
    },
    properties: {
        // 最左边默认按钮
        leftIcon: {
            type: String,
            value: 'favor'
        },
        // 最左边默认点击按钮
        leftIconChanged: {
            type: String,
            value: 'favorfill'
        },
        leftIconChangedColor: {
            type: String,
            value: 'orange'
        }

    },
    data: {
        disableButton: false,//记录按钮是否禁用
        showDefaultLeftIcon: true,//最左边的按钮是否时默认的
        inputData: "",
        focus: false, //记录input focus状态
        InputBottom: 0,//设置input底部的距离，与position:flex的view
        // !!!emoji部分!!!
        cfBg: false, //很好的思路，当点击空白部分的时候，隐藏掉emoji
        isShow: false,//控制emoji表情是否显示
        isLoad: true,//解决初试加载时emoji动画执行一次
        emojis: [],//用于动态渲染
        emojiChar: "☺-😋-😌-😍-😏-😜-😝-😞-😔-😪-😭-😁-😂-😃-😅-😆-👿-😒-😓-😔-😏-😖-😘-😚-😒-😡-😢-😣-😤-😢-😨-😳-😵-😷-😸-😻-😼-😽-😾-😿-🙊-🙋-🙏-✈-🚇-🚃-🚌-🍄-🍅-🍆-🍇-🍈-🍉-🍑-🍒-🍓-🐔-🐶-🐷-👦-👧-👱-👩-👰-👨-👲-👳-💃-💄-💅-💆-💇-🌹-💑-💓-💘-🚲",
        //0x1f---
        emoji: [
            "60a", "60b", "60c", "60d", "60f",
            "61b", "61d", "61e", "61f",
            "62a", "62c", "62e",
            "602", "603", "605", "606", "608",
            "612", "613", "614", "615", "616", "618", "619", "620", "621", "623", "624", "625", "627", "629", "633", "635", "637",
            "63a", "63b", "63c", "63d", "63e", "63f",
            "64a", "64b", "64f", "681",
            "68a", "68b", "68c",
            "344", "345", "346", "347", "348", "349", "351", "352", "353",
            "414", "415", "416",
            "466", "467", "468", "469", "470", "471", "472", "473",
            "483", "484", "485", "486", "487", "490", "491", "493", "498", "6b4"
        ],
        // !!!emoji部分结束!!!
        emojis: [],//qq、微信原始表情
        alipayEmoji: [],//支付宝表情
        //左边栏切换到不同的样式，显示评论、回复的信息主体
        leftTips: "",
        showLeftTips: false,
    },
    // 生命周期
    lifetimes: {
        created: function () {
            var em = {}, that = this, emChar = that.data.emojiChar.split("-");
            that.data.emoji.forEach(function (v, i) {
                em = {
                    char: emChar[i],
                    emoji: "0x1f" + v
                };
                that.data.emojis.push(em)
            });
            //alipayEmoji
            // for (var j = 1; j <= 121; j++) {
            //   if (j < 10) j = "0" + j;
            //   that.data.alipayEmoji.push("emotion_small_" + j)
            // }
            //!!vance:解决视图不更新问题

        },
        //更新必须放在ready生命函数下，否则不更新!!!!!!!!
        ready: function () {
            this.setData({
                emojis: this.data.emojis
            });
        }
    },
    methods: {
        //解决滑动穿透问题
        emojiScroll: function (e) {
        },
        //点击表情显示隐藏表情盒子
        emojiShowHide: function () {
            console.log("showandhide")
            this.setData({
                isShow: !this.data.isShow,
                isLoad: false,
                inputData: this.data.inputData,
            });
            // 改变遮罩
            this.triggerEvent('parentChangeBg', {value: this.data.isShow});
            if (this.data.isShow) {
                console.log("子：遮罩开启")
            } else {
                console.log("子：遮罩关闭");
            }
        },
        //表情选择
        emojiChoose: function (e) {
            //当前输入内容和表情合并
            this.setData({
                inputData: this.data.inputData + e.currentTarget.dataset.emoji,
            })
        },
        //点击emoji背景遮罩隐藏emoji盒子
        hideEmoji: function () {
            console.log("子：因遮罩被触碰，隐藏表情");
            this.setData({
                isShow: false,
            })
        },
        //文本域获得焦点事件处理
        InputFocus(e) {
            //如果已经弹出了表情框，则不弹回去
            //不然的话
            if (!this.data.isShow) {
                this.setData({
                    // InputBottom: e.detail.height,
                    isShow: false,
                });
                // 取消遮罩
                this.triggerEvent('parentChangeBg', {value: false});
            }
        },
        //失去焦点
        InputBlur(e) {
            this.setData({
                InputBottom: 0,
            })
        },
        //bindInput事件
        getinput: function (e) {
            this.setData({
                inputData: e.detail.value
            });
        },

        //接口
        //按钮点击事件
        buttonTap: function () {
            // console.log("button tap");
            //召唤父组件函数
            this.triggerEvent('parentButtonTap', {message: this.data.inputData});
        },

        // 给父组件调用，清除input的内容
        childClearInput: function () {
            this.setData({
                inputData: ""
            });
        },
        //改变父组件遮罩状态
        changeBf: function (exit) {
            this.triggerEvent('parentChangeBg', {value: exit});
        },
        //当最左边的按钮被按下时
        leftIconPassed: function () {
            // console.log("子：最左边按钮被按下");
            this.triggerEvent('parentLeftIconPassed', {isDefault: this.data.showDefaultLeftIcon});
        },
        // 改变最左边的按钮，由父组件触发
        childChangeLeftIcon: function () {
            this.setData({
                showDefaultLeftIcon: !this.data.showDefaultLeftIcon
            })
        },
        //改变最左边的按钮，为默认状态
        childChangeLeftIconToDefault(){
            this.setData({
                showDefaultLeftIcon: true,
            });
        },
        //改变最左边的按钮，为非默认状态
        childChangeLeftIconToNotDefault() {
            this.setData({
                showDefaultLeftIcon: false,
            });
        },
        // 调用此函数可以设置聚焦在input上
        setFocus: function () {
            console.log("子：设置聚焦");
            this.setData({
                focus: true
            });
        },
        //调用次函数取消显示聚焦
        cancelFocus: function () {
            // console.log("子组件：取消聚焦");
            this.setData({
                focus: false
            });
        },
        //显示左边提示
        childShowLeftTips(tips) {
            this.setData({
                leftTips: tips,
                showLeftTips: true
            });
            this.setFocus();
        },
        //隐藏左边提示
        hideLeftTips() {
            this.setData({
                leftTips: '',
                showLeftTips: false
            });
            this.triggerEvent('parentHideLeftTips', {});
        },
        //清除inputData的内容
        childClearInputData() {
            console.log("子组件，清除input里面的内容")
            this.data.inputData = "";
            this.setData({
                inputData: this.data.inputData
            });
        },
        //禁用发送按钮
        childDisableButton(){
            this.setData({
                disableButton: true
            });
        },
        //启用发送按钮
        childAbleButton(){
            this.setData({
                disableButton: false
            });
        }
    }
});
