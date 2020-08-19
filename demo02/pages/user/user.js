const app = getApp();
Page({
    data: {
        StatusBar: app.globalData.StatusBar,
        CustomBar: app.globalData.CustomBar,
        iconList: [{
            icon: 'cardboardfill',
            color: 'red',
            badge: 120,
            name: 'VR'
        }, {
            icon: 'recordfill',
            color: 'orange',
            badge: 1,
            name: '录像'
        }, {
            icon: 'picfill',
            color: 'yellow',
            badge: 0,
            name: '图像'
        }, {
            icon: 'noticefill',
            color: 'olive',
            badge: 22,
            name: '通知'
        }],
        gridCol: 4,
        skin: false
    },
    onLoad(query) {
       console.log(wx.getUserInfo())
    },
    switchSex: function (e) {
        this.setData({
            skin: e.detail.value
        });
    },

    // ListTouch触摸开始
    ListTouchStart: function(e) {
        this.setData({
            ListTouchStart: e.touches[0].pageX
        })
    },

    // ListTouch计算方向
    ListTouchMove: function(e) {
        this.setData({
            ListTouchDirection: e.touches[0].pageX - this.data.ListTouchStart > 0 ? 'right' : 'left'
        })
    },

    // ListTouch计算滚动
    ListTouchEnd: function(e) {
        if (this.data.ListTouchDirection == 'left') {
            this.setData({
                modalName: e.currentTarget.dataset.target
            })
        } else {
            this.setData({
                modalName: null
            })
        }
        this.setData({
            ListTouchDirection: null
        })
    },

    onTap: function() {
        console.log("按钮被点击了");
        wx.request({
            url: 'https://localhost:8080/test',
            success: function (res) {
                console.log("回调成功");
                console.log(res);
            },
        });
    },

    login: function() {
        console.log("登录按钮被点击,开始登录");
        wx.login({
            success: function (res) {
                console.log("获取成功");
                console.log(res);
            },
            fail: function () {
                console.log("获取失败");
            }
        })

    }
})
