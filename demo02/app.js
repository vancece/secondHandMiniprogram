/*
 * @Descripttion: 
 * @version:  
 * @Author: Ghost
 * @Date: 2020-08-14 17:50:12
 * @LastEditors: Ghost
 * @LastEditTime: 2020-10-26 13:37:53
 */
//app.js
App({
    onLaunch: function () {
        //----------------------！！！！！！！！！！！！！！！！清除本地存储！！！！！！！！！！！！！！
        try {
            wx.removeStorage({
                key: 'userData',
                success () {}
            })
        } catch(e) {
            console.error(e)
        }
        //----------------------！！！！！！！！！！！！！！！！清除本地存储！！！！！！！！！！！！！！



        this.globalData.userDataInitFinished = false;
        const that = this;
        wx.cloud.init({
            env: "second-hand-5w4l0"
        });
        this.globalData.userDataInitFinished = false;
        //0.缓存测试

        //更新
        const updateManager = wx.getUpdateManager()

        updateManager.onUpdateReady(function () {
            wx.showModal({
                title: '更新提示',
                content: '新版本已经准备好，不兼容旧版本，请问是否重启？',
                success: function (res) {
                    if (res.confirm) {
                        // 新的版本已经下载好，调用 applyUpdate 应用新版本并重启
                        updateManager.applyUpdate()
                    }
                }
            })

        });
       

// * @FileName: app
// * @FilePath: I:\WeiXin\ershougou\demo02\app.js
// * @Author: vancece
// * @Email: vancece@outlook.com
// * @CreatedTime: 2020/8/20 15:02
// * @LastChangeTime: 2020年8月21日19:03:22
// * @Declaration: 用户进入小程序，初始用户信息
//0.检测存储userData缓存
        wx.getStorage({
            key: 'userData',
            success(res) {
                //0.1将缓存的userData设为全局变量的userData
                // console.log("app.js")
                // console.log(res)
                that.globalData.userData = res.data
                that.globalData.userDataInitFinished = true;
                //0.2调用云函数更新用户登录时间
                wx
                    .cloud
                    .callFunction({
                        name: 'updateUserLastLoginTime',
                        data: {}
                    })
                    .then(res => {
                        // 获取用户的全部信息
                        wx
                            .cloud
                            .callFunction({
                                name: 'getUserAllData',
                                data: {}
                            })
                            .then(res => {
                                //0.3更新本地用户登录时间
                                that.globalData.userData = res.result.data[0];
                                wx.setStorage({
                                    key: 'userData',
                                    data: that.globalData.userData
                                });
                            })
                            .then(() => {
                                //1.2 查看用户是否已授权
                                if (that.globalData.userData.isAuthorize) {
                                    // 2.1调用getUserInfo,更新本地数据
                                    wx.getUserInfo({
                                        lang: 'zh_CN',
                                        success: function (res) {
                                            const userInfo = res.userInfo;
                                            //跳过
                                            if (!that.globalData.userData.username) {
                                                that.globalData.userData.username = userInfo.nickName;
                                            }

                                            that.globalData.userData.imageUrl = userInfo.avatarUrl;
                                            that.globalData.userData.gender = userInfo.gender;
                                            if (!that.globalData.userData.province) {
                                                that.globalData.userData.province = userInfo.province;
                                            }
                                            if (!that.globalData.userData.city) {
                                                that.globalData.userData.city = userInfo.city;
                                            }
                                            if (!that.globalData.userData.country) {
                                                that.globalData.userData.country = userInfo.country;
                                            }
                                            //2.2更新缓存UserData
                                            wx.setStorage({
                                                key: 'userData',
                                                data: that.globalData.userData
                                            })
                                        }
                                    });
                                } else {
                                }
                            })
                    });
                // 0.1将缓存的userData设为全局变量的userData
            },
            fail() {
                //1.进入小程序，云调用云函数检测数据库是否存在该用户
                wx.cloud.callFunction({
                    name: 'checkUserExit',
                    data: {}
                }).then(res => {
                    if (res.result.exit) {
                        //1.1.云调用函数更新用户信息,,返回用户的全部信息
                        // 更新用户最后登录时间
                        wx
                            .cloud
                            .callFunction({
                                name: 'updateUserLastLoginTime',
                                data: {}
                            })
                            .then(res => {
                                // 获取用户的全部信息
                                wx
                                    .cloud
                                    .callFunction({
                                        name: 'getUserAllData',
                                        data: {}
                                    })
                                    .then(res => {
                                        that.globalData.userData = res.result.data[0];
                                        that.globalData.userDataInitFinished = true;
                                    })
                                    .then(res => {
                                        //1.2 查看用户是否已授权
                                        if (that.globalData.userData.isAuthorize) {
                                            // 2.1调用getUserInfo,更新本地数据
                                            wx.getUserInfo({
                                                lang: 'zh_CN',
                                                success: function (res) {
                                                    const userInfo = res.userInfo;
                                                    //跳过
                                                    if (!that.globalData.userData.username) {
                                                        that.globalData.userData.username = userInfo.nickName;
                                                    }

                                                    that.globalData.userData.imageUrl = userInfo.avatarUrl;
                                                    that.globalData.userData.gender = userInfo.gender;
                                                    if (!that.globalData.userData.province) {
                                                        that.globalData.userData.province = userInfo.province;
                                                    }
                                                    if (!that.globalData.userData.city) {
                                                        that.globalData.userData.city = userInfo.city;
                                                    }
                                                    if (!that.globalData.userData.country) {
                                                        that.globalData.userData.country = userInfo.country;
                                                    }
                                                    //2.2更新缓存UserData
                                                    wx.setStorage({
                                                        key: 'userData',
                                                        data: that.globalData.userData
                                                    })
                                                },
                                                fail: function () {
                                                    // console.log("getUserInfo失败")
                                                }
                                            });
                                        } else {

                                        }
                                    })
                                    .then(res => {
                                        //2.3调用云函数更新数据库数据
                                        wx.cloud.callFunction({
                                            name: 'updateUserData',
                                            data: {
                                                userData: that.globalData.userData
                                            }
                                        })
                                            .then(res => {
                                                that.globalData.userData.lastLoginTime = res.result.lastLoginTime;
                                            })
                                            //设置已经初始化userData
                                            .then(res => {
                                                that.globalData.userDataInitFinished = true;
                                            });
                                    })
                                    .catch(console.error);
                            })

                    } else {
                        //3.1记录库新增一条记录，设置OpenId,随机设置名字，设置未授权状态
                        wx
                            .cloud
                            .callFunction({
                                name: 'insertNewUserWithEmptyData',
                                data: {}
                            })
                            .then(res => {
                            })
                            .then(() => {
                                //3.2返回用户的全部信息
                                wx
                                    .cloud
                                    .callFunction({
                                        name: 'getUserAllData',
                                        data: {}
                                    })
                                    .then(res => {
                                        //3.3本地将返回的信息设置全局变量
                                        that.globalData.userData = res.result.data[0];
                                        that.globalData.userDataInitFinished = true;
                                        //3.4更新本地缓存userData
                                        wx.setStorage({
                                            key: 'userData',
                                            data: that.globalData.userData
                                        })
                                    })
                                    .catch(console.error);
                            });
                    }
                }).catch(console.error);
            }
        })


        //如果第一次进来，创建一个聊天记录的数组
        var value = wx.getStorageSync('chatting')
        if(!value){
            wx.setStorageSync('chatting', [])
        }
        //初始化全局变量chatting
        let tmp =  wx.getStorageSync('chatting');
        this.globalData.chatting=tmp;


        // for(;;)
        // {
        //     if(this.globalData.userDataInitFinished == true) break;
        // }
       
        if(this.globalData.userDataInitFinished == false)
        {
            setTimeout(()=>{
                this.loadChat();
                this.startChat();
            },5000)
        }else{
           
                this.loadChat();
                this.startChat();
         
        }
      
     
    },

    onShow(){

        // console.log(this.globalData.userData);
        //如果第一次进来，创建一个聊天记录的数组
        // var value = wx.getStorageSync('chatting')
        // if(!value){
        //     wx.setStorageSync('chatting', [])
        // }
        //初始化全局变量chatting
        // let tmp =  wx.getStorageSync('chatting');
        // this.globalData.chatting=tmp;
    },
    onHide(){
        wx.setStorageSync('chatting', this.globalData.chatting)
        // console.log("触发apponhide");
        //全部改为已接收
        wx.cloud.callFunction({
            // 要调用的云函数名称
            name: 'loadMessage',
            // 传递给云函数的event参数
            data: {
              status: 1,
            }
          })
    },

    loadChat(){

        let that =this
         //接收未接收的聊天数据
       wx.cloud.callFunction({
        // 要调用的云函数名称
        name: 'loadMessage',
        // 传递给云函数的event参数
        data: {
          status: 2,
        }
      }).then(res => {
        // console.log("未读信息",res);
        //放进对应的人员中
        for(let i=0;i<res.result.data.length;i++)
        {
            let flag=0;//查询是否存在该对象
            for(let j=0;j< that.globalData.chatting.length;j++)
            {
                if(that.globalData.chatting[j].openid == res.result.data[i].sender)
                {
                    flag=1;
                    break;
                }
            }
            if(flag==0)
            {
                //不存在
                const db = wx.cloud.database()
                db.collection('user').where({
                 openid:res.result.data[i].sender
               }).get().then(res1 => {
                 // console.log(res1.data)
                 let tmp={
                   openid:res1.data[0].openid,
                   username:res1.data[0].username,
                   imageUrl:res1.data[0].imageUrl,
                   isRead:false,
                   chat:[]
               }
               that.globalData.chatting.push(tmp)
               // console.log("qianmian");
            
                //把接收到的消息放进全局的聊天变量中
                for(let j=0;j<that.globalData.chatting.length;j++)
                {
                    if(that.globalData.chatting[j].openid==res.result.data[i].sender)
                    {
                        // console.log("app.js插入一条");
                        that.globalData.chatting[j].chat.push(res.result.data[i])
                        that.globalData.chatting[j].isRead = false
                        break;
                    }
                }
  
                  //显示小红点
                  wx.showTabBarRedDot({
  
                      index: 3,
              
                  });
              

               })
            }
            else{
                //存在
                //把接收到的消息放进全局的聊天变量中
                for(let j=0;j<that.globalData.chatting.length;j++)
                {
                    if(that.globalData.chatting[j].openid==res.result.data[i].sender)
                    {
                        // console.log("app.js插入一条");
                        that.globalData.chatting[j].chat.push(res.result.data[i])
                        that.globalData.chatting[j].isRead = false
                        break;
                    }
                }

                //显示小红点
                wx.showTabBarRedDot({

                    index: 3,
            
                });
            }
        }
      })
    },

    startChat()
    {
        // 监听聊天
        let that = this;
        // console.log(this.globalData);
        // console.log(this.globalData.userData);
        const db = wx.cloud.database()
        this.globalData.chat = db.collection('chat')
        .where({
            receiver:that.globalData.userData.openid, // 填入当前用户 openid
            //receiver:"o78Ah5ev393S0TztSYjY11HUYVpM", // 填入当前用户 openid
            isRead:false
        })
        .orderBy('time', 'asc')
        .watch({
            onChange: function(snapshot) {
            // console.log('snapshot', snapshot)



                //全部改为已接收
            wx.cloud.callFunction({
                // 要调用的云函数名称
                name: 'loadMessage',
                // 传递给云函数的event参数
                data: {
                status: 1,
                }
            })

            // console.log(snapshot.docChanges[0].doc);
            if(snapshot.type != 'init' && snapshot.docChanges[0].dataType!= "update"){
                //查询到的数据插入到全局的chatting
                let flag=0;//查询是否存在该对象
                for(let i=0;i< that.globalData.chatting.length;i++)
                {
                    if(that.globalData.chatting[i].openid==snapshot.docChanges[0].doc.sender)
                    {
                        flag=1;
                        // console.log("已存在对象");
                        break;
                    }
                }
                if(flag==0){
                    // console.log("不存在对象");
                    //不存在就创建该对象
                const db = wx.cloud.database()
                db.collection('user').where({
                 openid:snapshot.docChanges[0].doc.sender
               }).get().then(res => {
                 // console.log(res.data)
                 let tmp={
                   openid:snapshot.docChanges[0].doc.sender,
                   username:res.data[0].username,
                   imageUrl:res.data[0].imageUrl,
                   isRead:false,
                   chat:[]
               }
               that.globalData.chatting.push(tmp)
               // console.log("houmian");
             
                  //把接收到的消息放进全局的聊天变量中
                  for(let i=0;i<that.globalData.chatting.length;i++)
                  {
                      if(that.globalData.chatting[i].openid==snapshot.docChanges[0].doc.sender)
                      {
                        // console.log("app.js插入一条");
                          that.globalData.chatting[i].chat.push(snapshot.docChanges[0].doc)
                          that.globalData.chatting[i].isRead = false
                          break;
                      }
                  }
  
                  //显示小红点
                  wx.showTabBarRedDot({
  
                      index: 3,
              
                  });
                  if(that.globalData.indexChat!="")
                  {
                       that.globalData.indexChat.updateData();
                  } 
                  if(that.globalData.indexChatting!="")
                  {
                       that.globalData.indexChatting.updateData();
                  } 
               
              

               })

                }
                else{
            
                let fff=0;
                    // console.log("hello1");
                //把接收到的消息放进全局的聊天变量中
                for(let i=0;i<that.globalData.chatting.length;i++)
                {
                    if(that.globalData.chatting[i].openid==snapshot.docChanges[0].doc.sender)
                    {
                        // console.log("app.js插入一条");
                        that.globalData.chatting[i].chat.push(snapshot.docChanges[0].doc)
                        that.globalData.chatting[i].isRead = false
                        fff=1
                        break;
                    }
                    if(fff) break;
                }

                //显示小红点
                wx.showTabBarRedDot({

                    index: 3,
            
                });
                // console.log("hello");
                if(that.globalData.indexChat!="")
                {
                     that.globalData.indexChat.updateData();
                     that.globalData.indexChat.updateData();
                } 
                if(that.globalData.indexChatting!="")
                {
                     that.globalData.indexChatting.updateData();
                } 
                
            }
          

        }

            },
            onError: function(err) {
            console.error('the watch closed because of error', err)
            }
        })
    },

    closeChat()
    {
         this.globalData.chat.close()
    },

    // 给子页面调用，升级页面数据
    updateUserData(obj) {
        this.globalData.userData = obj;
    },
    // 给子页面调用，升级页面数据
    updateChatting(obj) {
        this.globalData.chatting = obj;
    },
    

    globalData: {
        userData: {},
        userDataInitFinished: false,
        //全局变量的聊天记录
        chatting:[],
       indexChat:"",
       indexChatting:"",
    
    },
    initData(res) {
        this.globalData.userData = res.data;
        this.globalData.userDataInitFinished = true;
    }
})
