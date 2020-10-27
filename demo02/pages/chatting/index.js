/*
 * @Descripttion: 
 * @version: 
 * @Author: Ghost
 * @Date: 2020-08-15 12:43:55
 * @LastEditors: Ghost
 * @LastEditTime: 2020-10-26 21:35:33
 */
const getTimeStamp = require("../../moudles/time/getTimeStamp/getTimeStamp.js")
const app = getApp();
Page({
    data: {
        cfBg: false,
        InputBottom: 0,
        goodsData: {},
        goodsOwner: {},
        message: {
            sender: null,
            senderName: null,
            senderImg: null,
            receiver: null,
            message: "",
            time: null,
            isRead: false,
            senderDel: false,
            receiverDel: false
        },
        chat: [],
        close: null,
        userData: {},
        today: null,
        title: null
    },
    // InputFocus(e) {
    //   this.setData({
    //     InputBottom: e.detail.height
    //   })
    // },
    // InputBlur(e) {
    //   this.setData({
    //     InputBottom: 0
    //   })
    // }

    onLoad: function (options) {
        // console.log(JSON.parse(options.goodsData));
        let tmp = JSON.parse(options.goodsData)
        //获取对应商品的用户信息
        this.setData({
            goodsData: JSON.parse(options.goodsData),
            goodsOwner: tmp.ownerWxid
        })
        //console.log(app.globalData.userData);
        //console.log(this.data.goodsOwner);
        this.setData({
            userData: app.globalData.userData
        })
        //app.globalData.indexChatting = this
        //     //先获取全局变量的值
        // console.log(app.globalData.chatting);
        this.setData({
            chat: JSON.parse(JSON.stringify(app.globalData.chatting))
        })

        this.pageScrollToBottom()


        //获取今天的时间
        //this.getTime()


        //得到本地时间
        var d = new Date();

        //得到1970年一月一日到现在的秒数
        var local = d.getTime();

        //本地时间与GMT时间的时间偏移差
        var offset = d.getTimezoneOffset() * 60000;

        //获取本地时区，判断如果是负的则相加得到格林尼治时间，正的则相减
        var localUtc = new Date().getTimezoneOffset() / 60;
        //得到现在的格林尼治时间
        var utcTime;
        if (localUtc > 0) {
            utcTime = local - offset;
        } else {
            utcTime = local + offset;
        }

        //得到时区的绝对值
        var localTime = utcTime + 3600000 * Math.abs(localUtc);

        var nd = new Date(localTime);
        let YY = nd.getFullYear() + '年';
        let MM = nd.getMonth() + 1 + '月';
        let dd = nd.getDate() + '日';
        let hh = nd.getHours() + ':';
        let mm = nd.getMinutes() + ':';
        let ss = nd.getSeconds();
        // console.log(YY + MM + dd + hh + mm + ss);
        this.setData({
            today: YY + MM + dd
        })

        const db = wx.cloud.database()
        db.collection('user').where({
            openid: this.data.goodsOwner
        }).get({
            success: res => {
                // console.log(res.data[0].username);
                wx.setNavigationBarTitle({
                    title: res.data[0].username
                });
            }
        })


    },

    onShow() {

        this.setData({
            chat: JSON.parse(JSON.stringify(app.globalData.chatting))
        })
        this.pageScrollToBottom()

        //设置为已读
        for (let i = 0; i < app.globalData.chatting.length; i++) {
            if (app.globalData.chatting[i].openid == this.data.goodsOwner) {
                app.globalData.chatting[i].isRead = true;
                // console.log("chatting设置为true");
            }
        }
        // console.log("赋给this chatting");
        app.globalData.indexChatting = this
    },


// onShow(){

//     //app.closeChat();

//     //先获取全局变量的值
//     console.log(app.globalData.chatting);
//        this.setData({
//          chat:JSON.parse(JSON.stringify(app.globalData.chatting))
//        })

//        let that=this;
//        //在本页面监听
//        const db = wx.cloud.database()
//        const watcher = db.collection('chat')
//        .where({
//          receiver: app.globalData.userData.openid, // 填入当前用户 openid
//          isRead:false
//        })
//        .watch({
//          onChange: function(snapshot) {
//            console.log('snapshot111', snapshot)
//            // console.log(snapshot.docChanges[0].doc);
//            if(snapshot.type != 'init'){
//                //查询到的数据插入到全局的chatting
//                let flag=0;//查询是否存在该对象
//                for(var i=0;i< that.data.chat.length;i++)
//                {
//                    if(that.data.chat[i].openid==snapshot.docChanges[0].doc.sender)
//                    {
//                        flag=1;
//                        break;
//                    }
//                }
//                if(flag==0){
//                 //不存在就创建该对象
//                 const db = wx.cloud.database()
//                 db.collection('user').where({
//                  openid:snapshot.docChanges[0].doc.sender
//                }).get().then(res => {
//                  console.log(res.data)
//                  let tmp={
//                    openid:snapshot.docChanges[0].doc.sender,
//                    username:res.data[0].username,
//                    imageUrl:res.data[0].imageUrl,
//                    isRead:false,
//                    chat:[]
//                }
//                that.data.chat.push(tmp)
//                that.setData({
//                  chat:that.data.chat
//                })

//                 //把接收到的消息放进全局的聊天变量中
//                 for(var i=0;i<that.data.chat.length;i++)
//                 {
//                     if(that.data.chat[i].openid==snapshot.docChanges[0].doc.sender)
//                     {
//                         console.log("chatting.js插入一条");
//                     that.data.chat[i].chat.push(snapshot.docChanges[0].doc)
//                     //再具体聊天页面时发送者为当前聊天者，则标记为已读,否则标记为未读
//                     if(snapshot.docChanges[0].doc.sender == that.data.goodsOwner)
//                     {
//                         let UpdateIsRead = "chat["+i+"].isRead";
//                         that.setData({
//                             [UpdateIsRead]:true
//                         })
//                     }else{
//                         let UpdateIsRead = "chat["+i+"].isRead";
//                         that.setData({
//                             [UpdateIsRead]:false
//                         })
//                     }
//                     that.setData({
//                         chat:that.data.chat,
//                     })
//                     break;
//                     }
//                 }
//                 that.pageScrollToBottom();

//                })
//                }else{

//                //把接收到的消息放进全局的聊天变量中
//                for(var i=0;i<that.data.chat.length;i++)
//                {
//                    if(that.data.chat[i].openid==snapshot.docChanges[0].doc.sender)
//                    {
//                     console.log("chatting.js插入一条");
//                      that.data.chat[i].chat.push(snapshot.docChanges[0].doc)
//                      //再具体聊天页面时发送者为当前聊天者，则标记为已读,否则标记为未读
//                      if(snapshot.docChanges[0].doc.sender == that.data.goodsOwner)
//                      {
//                         let UpdateIsRead = "chat["+i+"].isRead";
//                         that.setData({
//                             [UpdateIsRead]:true
//                         })
//                      }else{
//                         let UpdateIsRead = "chat["+i+"].isRead";
//                         that.setData({
//                             [UpdateIsRead]:false
//                         })
//                      }
//                      that.setData({
//                        chat:that.data.chat,
//                      })
//                      break;
//                    }
//                }
//                that.pageScrollToBottom();
//             }
//             }

//          },
//          onError: function(err) {
//            console.error('the watch closed because of error', err)
//          }
//        })


//        this.setData({
//          close:watcher
//        })

//        this.pageScrollToBottom();

//      },


    //隐藏页面时
    onUnload() {
        //    this.data.close.close();
        //    app.globalData.chatting=JSON.parse(JSON.stringify(this.data.chat))
        //    console.log("触发onhide");
        //app.startChat();
        // console.log("触发chatting onhide");
        app.globalData.indexChatting = ""

    },

    onHide() {
        // console.log("触发chatting onhide");
        app.globalData.indexChatting = ""
    },

    updateData() {
        this.setData({
            chat: JSON.parse(JSON.stringify(app.globalData.chatting))
        })
        // console.log("updatedata");
        this.pageScrollToBottom()

        //如果收到的信息为自己，设置为已读
        for (let i = 0; i < app.globalData.chatting.length; i++) {
            if (app.globalData.chatting[i].openid == this.data.goodsOwner) {
                app.globalData.chatting[i].isRead = true;
                // console.log("chatting设置为true");
            }
        }

    },

    //  获取时间
    async getTime() {
        // return await getTimeStamp.getFormatTime();
        let tmp = await getTimeStamp.getFormatTimeOnlyDate();
        this.setData({
            today: tmp
        })
    },

    async getTimeAll() {
        return await getTimeStamp.getFormatTime()
    },

    //父组件处理子组件按钮点击函数
    parentButtonTap: function (e) {
        if (!e.detail.message) {
            this.parentFocusInput();
            return
        }
        // console.log("父：组件收到按下按钮信息" + e.detail.message);
        //console.log(app.globalData.chatting);
        let that = this

        //把要发送的信息push到对应的chatting对象的聊天记录数组里面以及上传到数据库
        //let that=this;
        this.setData({
            ["message.sender"]: app.globalData.userData.openid,
            ["message.senderName"]: app.globalData.userData.username,
            ["message.senderImg"]: app.globalData.userData.imageUrl,
            ["message.receiver"]: that.data.goodsOwner,
            ["message.message"]: e.detail.message,
            // ["message.time"]:new Date().toLocaleString('chinese',{hour12:false})
        })
        // console.log(this.data.message);


        //获取时间
        // const n = Date.now() + 8 * 3600000;
        // const date = new Date(n);
        // const h = date.getHours() < 10 ? '0' + date.getHours() + ':' : date.getHours() + ':';
        // const m = date.getMinutes() < 10 ? '0' + date.getMinutes() + ':' : date.getMinutes() + ':';
        // const s = date.getSeconds() < 10 ? '0' + date.getSeconds() : date.getSeconds();
        // const Y = date.getFullYear() + '年';
        // const M = (date.getMonth() + 1) + '月';
        // const D = date.getDate() + '日';

        //var tmp_time = await this.getTimeAll();
        //var tmp_time = Y + M + D + " " + h + m + s;


        //得到本地时间
        var d = new Date();

        //得到1970年一月一日到现在的秒数
        var local = d.getTime();

        //本地时间与GMT时间的时间偏移差
        var offset = d.getTimezoneOffset() * 60000;

        //获取本地时区，判断如果是负的则相加得到格林尼治时间，正的则相减
        var localUtc = new Date().getTimezoneOffset() / 60;
        //得到现在的格林尼治时间
        var utcTime;
        if (localUtc > 0) {
            utcTime = local - offset;
        } else {
            utcTime = local + offset;
        }

        //得到时区的绝对值
        var localTime = utcTime + 3600000 * Math.abs(localUtc);

        var nd = new Date(localTime);
        let YY = nd.getFullYear() + '年';
        let MM = nd.getMonth() + 1 + '月';
        let dd = nd.getDate() + '日';
        let hh = nd.getHours() + ':';
        if (nd.getMinutes() < 10) {
            var mm = Array(2).join(0) + nd.getMinutes().slice(-2)
            mm = mm + ':'
        } else {
            var mm = nd.getMinutes() + ':';
        }
        let ss = nd.getSeconds();
        // console.log(YY + MM + dd + hh + mm + ss);
        var tmp_time = YY + MM + dd + " " + hh + mm + ss;

        this.setData({
            ["message.time"]: tmp_time
        })


        //按下发送按钮首先要判断本地存储是否已经存在该对象，如果有就push，没有就创建一个再push
        //用一个flag标记是否存在 0不存在
        let flag = 0;
        for (let i = 0; i < app.globalData.chatting.length; i++) {
            if (app.globalData.chatting[i].openid == this.data.goodsOwner) {
                flag = 1;
                break;
            }
        }
        if (flag == 0) {
            //不存在就创建该对象
            const db = wx.cloud.database()
            db.collection('user').where({
                openid: that.data.goodsOwner
            }).get().then(res => {
                // console.log(res.data)
                let tmp = {
                    openid: that.data.goodsOwner,
                    username: res.data[0].username,
                    imageUrl: res.data[0].imageUrl,
                    isRead: true,
                    chat: []
                }
                // console.log("新增用户", tmp);
                app.globalData.chatting.push(tmp)

                //把要发送的消息放进全局的聊天变量中
                for (let i = 0; i < app.globalData.chatting.length; i++) {
                    if (app.globalData.chatting[i].openid == that.data.goodsOwner) {
                        app.globalData.chatting[i].chat.push(JSON.parse(JSON.stringify(that.data.message)))
                        break;
                    }
                }

                that.updateData();

            })
        } else {

            //把要发送的消息放进全局的聊天变量中
            for (let i = 0; i < app.globalData.chatting.length; i++) {
                if (app.globalData.chatting[i].openid == that.data.goodsOwner) {
                    app.globalData.chatting[i].chat.push(JSON.parse(JSON.stringify(that.data.message)))
                    break;
                }
            }
            that.updateData();

        }

        this.pageScrollToBottom()

        //上传到数据库
        wx.cloud.callFunction({
            // 需调用的云函数名
            name: 'sendMessage',
            // 传给云函数的参数
            data: {
                message: this.data.message
            },
            // 成功回调
            //complete: console.log
        })


        //如果消息为空，设置聚焦
        if (!e.detail.message) {
            this.parentFocusInput();
        }
        this.clearInput()
        this.pageScrollToBottom()
    },
//父组件处理子组件要求改变遮罩状态
    parentChangeBg: function (e) {
        // console.log("父：收到改变遮罩信息", e.detail.value);
        this.setData({
            cfBg: e.detail.value
        })
        if (this.data.cfBg) {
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
        // console.log("父，遮罩被触碰");
        this.setData({
            cfBg: false
        });
        this.selectComponent("#send-message-bar").hideEmoji();
    },
//子组件最左边的按钮按下时触发的事件
    parentLeftIconPassed: function (e) {
        // console.log("父：输入框最左边的按钮被按下");
        if (e.detail.isDefault) {
            // console.log("    是默认按钮");
        } else {
            // console.log("    不是默认按钮");
        }

        // console.log("父：切换最左边按钮样式")
        this.parentChangeLeftIcon();
    },
//修改按钮状态
    parentChangeLeftIcon: function () {
        this.selectComponent("#send-message-bar").childChangeLeftIcon();
    },
//聚焦于子组件上
    parentFocusInput: function () {
        // console.log("父：调用子组件函数设置聚焦");
        this.selectComponent("#send-message-bar").setFocus();
    },

    show() {
        const app = getApp();
        //console.log(app.globalData.chatting);
        //console.log(this.data.goodsOwner);
        // console.log(this.data.chat);
        this.pageScrollToBottom();
    },

    pageScrollToBottom: function () {
        wx.createSelectorQuery().select('#scrollpage').boundingClientRect(function (rect) {
            // console.log(rect.height);
            wx.pageScrollTo({
                scrollTop: rect.height,
            });
        }).exec()
    },

})
