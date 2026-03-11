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
        // emojiChar: "☺-😋-😌-😍-😏-😜-😝-😞-😔-😪-😭-😁-😂-😃-😅-😆-👿-😒-😓-😔-😏-😖-😘-😚-😒-😡-😢-😣-😤-😢-😨-😳-😵-😷-😸-😻-😼-😽-😾-😿-🙊-🙋-🙏-✈-🚇-🚃-🚌-🍄-🍅-🍆-🍇-🍈-🍉-🍑-🍒-🍓-🐔-🐶-🐷-👦-👧-👱-👩-👰-👨-👲-👳-💃-💄-💅-💆-💇-🌹-💑-💓-💘-🚲",
        emojiChar: "😀-😃-😄-😁-😆-😅-🤣-😂-🙂-🙃-😉-😊-😇-😍-🤩-😘-😗-☺️-😚-😙-😋-😛-😜-🤪-😝-🤑-🤗-🤭-🤫-🤔-🤐-🤨-😐-😑-😶-😏-😒-🙄-😬-🤥-😌-😔-😪-🤤-😴-😷-🤒-🤕-🤢-🤮-🤧-😵-🤯-🤠-😎-🤓-🧐-😕-😟-🙁-☹️-😮-😯-😲-😳-😦-😧-😨-😰-😥-😢-😭-😱-😖-😣-😞-😓-😩-😫-😤-😡-😠-🤬-😈-👿-💀-☠️-🤡-👹-👺-👻-👽-🙈-🙉-🙊-💋-💌-💘-💝-💖-💗-💓-💞-💕-💔-❤️-🧡-💛-💚-💙-💜-🖤-💬-🤳-👃-👅-👄-👶-🧒-👦-👧-👨-👩-👴-👵-🙍-🙍‍♂️-🙍‍♀️-🙎-🙎‍♂️-🙎‍♀️-🙅-🙅‍♂️-🙅‍♀️-🙆-🙆‍♂️-🙆‍♀️-💁-💁‍♂️-💁‍♀️-🙋-🙋‍♂️-🙋‍♀️-🙇-🙇‍♂️-🙇‍♀️-🤦-🤦‍♂️-🤦‍♀️-🤷-🤷‍♂️-🤷‍♀️-👨‍⚕️-👩‍⚕️-👨‍🎓-👩‍🎓-👨‍🏫-👩‍🏫-👨‍⚖️-👩‍⚖️-👨‍🌾-👩‍🌾-👨‍🍳-👩‍🍳-👨‍🔧-👩‍🔧-👨‍🏭-👩‍🏭-👨‍💼-👩‍💼-👨‍🔬-👩‍🔬-👨‍💻-👩‍💻-👨‍🎤-👩‍🎤-👨‍🎨-👩‍🎨-👨‍✈️-👩‍✈️-👨‍🚀-👩‍🚀-👨‍🚒-👩‍🚒-👮-👮‍♂️-👮‍♀️-🕵️-🕵️‍♂️-🕵️‍♀️-💂-💂‍♂️-💂‍♀️-👷-👷‍♂️-👷‍♀️-🤴-👸-👳-👳‍♂️-👳‍♀️-🧕-🤰-🤱-👼-🎅-🤶-🧙-🧙‍♂️-🧙‍♀️-🧚-🧚‍♂️-🧚‍♀️-🧛-🧛‍♂️-🧛‍♀️-🧜-🧜‍♂️-🧜‍♀️-🧝-🧝‍♂️-🧝‍♀️-🧞-🧞‍♀️-🧟-🧟‍♀️-💆-💆‍♂️-💆‍♀️-💇-💇‍♂️-💇‍♀️-🚶-🚶‍♂️-🚶‍♀️-🏃-🏃‍♂️-🏃‍♀️-💃-🕺-👯-👯‍♂️-👯‍♀️-🧖-🧖‍♂️-🧖‍♀️-🧗-🧗‍♂️-🧗‍♀️-🧘-🧘‍♂️-🧘‍♀️-💏-👨‍❤️‍💋‍👨-👩‍❤️‍💋‍👩-💑-👨‍❤️‍👨-👩‍❤️‍👩-👪-👨‍👩‍👧-👨‍👩‍👧‍👦-👨‍👩‍👦‍👦-👨‍👩‍👧‍👧-👨‍👨‍👦-👨‍👨‍👧-👨‍👨‍👧‍👦-👨‍👨‍👦‍👦-👨‍👨‍👧‍👧-👩‍👩‍👦-👩‍👩‍👧-👩‍👩‍👧‍👦-👩‍👩‍👦‍👦-👩‍👩‍👧‍👧-👨‍👦-👨‍👧-👨‍👧‍👦-👨‍👧‍👧-👩‍👦‍👦-👩‍👧-👩‍👧‍👦-👤-👥-🌬️-☃️-⛄-🎎-🗿-👰-🤵-🕴️",
        emoji: [
            "10001", "10002", "10003", "10004", "10005", "10006", "10007", "10008", "10009", "10010", "10011", "10012", "10013", "10014", "10015", "10016", "10017", "10018", "10019", "10020", "10021", "10022", "10023", "10024", "10025", "10026", "10027", "10028", "10029", "10030", "10031", "10032", "10033", "10034", "10035", "10036", "10037", "10038", "10039", "10040", "10041", "10042", "10043", "10044", "10045", "10046", "10047", "10048", "10049", "10050", "10051", "10052", "10053", "10054", "10055", "10056", "10057", "10058", "10059", "10060", "10061", "10062", "10063", "10064", "10065", "10066", "10067", "10068", "10069", "10070", "10071", "10072", "10073", "10074", "10075", "10076", "10077", "10078", "10079", "10080", "10081", "10082", "10083", "10084", "10085", "10086", "10087", "10088", "10089", "10090", "10091", "10092", "10093", "10094", "10095", "10096", "10097", "10098", "10099", "10100", "10101", "10102", "10103", "10104", "10105", "10106", "10107", "10108", "10109", "10110", "10111", "10112", "10113", "10114", "10115", "10116", "10117", "10118", "10119", "10120", "10121", "10122", "10123", "10124", "10125", "10126", "10127", "10128", "10129", "10130", "10131", "10132", "10133", "10134", "10135", "10136", "10137", "10138", "10139", "10140", "10141", "10142", "10143", "10144", "10145", "10146", "10147", "10148", "10149", "10150", "10151", "10152", "10153", "10154", "10155", "10156", "10157", "10158", "10159", "10160", "10161", "10162", "10163", "10164", "10165", "10166", "10167", "10168", "10169", "10170", "10171", "10172", "10173", "10174", "10175", "10176", "10177", "10178", "10179", "10180", "10181", "10182", "10183", "10184", "10185", "10186", "10187", "10188", "10189", "10190", "10191", "10192", "10193", "10194", "10195", "10196", "10197", "10198", "10199", "10200", "10201", "10202", "10203", "10204", "10205", "10206", "10207", "10208", "10209", "10210", "10211", "10212", "10213", "10214", "10215", "10216", "10217", "10218", "10219", "10220", "10221", "10222", "10223", "10224", "10225", "10226", "10227", "10228", "10229", "10230", "10231", "10232", "10233", "10234", "10235", "10236", "10237", "10238", "10239", "10240", "10241", "10242", "10243", "10244", "10245", "10246", "10247", "10248", "10249", "10250", "10251", "10252", "10253", "10254", "10255", "10256", "10257", "10258", "10259", "10260", "10261", "10262", "10263", "10264", "10265", "10266", "10267", "10268", "10269", "10270", "10271", "10272", "10273", "10274", "10275", "10276", "10277", "10278", "10279", "10280", "10281", "10282", "10283", "10284", "10285", "10286", "10287", "10288", "10289", "10290",
        ],
        newEmojisArray: [],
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
            // console.log("emChar");
            // console.log(emChar);
            this.data.newEmojisArray = emChar;
            // console.log("newEmojiArray");
            // console.log(this.data.newEmojisArray);
            this.setData({
                newEmojisArray: this.data.newEmojisArray
            })
            that.data.emoji.forEach(function (v, i) {
                em = {
                    char: emChar[i],
                    emoji: v
                };
                that.data.emojis.push(em)
            });
            that.setData({
                emojis: that.data.emojis
            })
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
            // console.log("showandhide")
            this.setData({
                isShow: !this.data.isShow,
                isLoad: false,
                inputData: this.data.inputData,
            });
            // 改变遮罩
            this.triggerEvent('parentChangeBg', {value: this.data.isShow});
            if (this.data.isShow) {
                // console.log("子：遮罩开启")
            } else {
                // console.log("子：遮罩关闭");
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
            // console.log("子：因遮罩被触碰，隐藏表情");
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
        childChangeLeftIconToDefault() {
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
            // console.log("子：设置聚焦");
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
            // console.log("子组件，清除input里面的内容")
            this.data.inputData = "";
            this.setData({
                inputData: this.data.inputData
            });
        },
        //禁用发送按钮
        childDisableButton() {
            this.setData({
                disableButton: true
            });
        },
        //启用发送按钮
        childAbleButton() {
            this.setData({
                disableButton: false
            });
        }
    }
});
