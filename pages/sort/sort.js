const app = getApp()
Page({
    data: {
        StatusBar: app.globalData.StatusBar,
        CustomBar: app.globalData.CustomBar,
        Custom: app.globalData.Custom,
        TabCur: 0,
        MainCur: 0,
        VerticalNavTop: 0,
        list: [],
        load: true,
        sortData: []
    },
    onLoad() {
        let that = this;
        wx.showLoading({
            title: '加载中...',
            mask: true
        });
        let list = [{}];
        for (let i = 0; i < 26; i++) {
            list[i] = {};
            list[i].name = String.fromCharCode(65 + i);
            list[i].id = i;
        }
        // console.log("进行函数的调用");
        wx.cloud.callFunction({
            name: "sortPageGetGoodsData",
            data: {}
        }).then((res) => {
            // console.log("结果是");
            // console.log(res.result);
            // console.log("进行函数的翻转");
            let newArrayData = [];
            for (let i = 0; i < res.result.length; i++) {
                newArrayData.push(res.result[res.result.length - i - 1]);
            }
            // console.log(newArrayData);
            that.data.sortData = newArrayData;
            that.setData({
                sortData: that.data.sortData
            });
        });
        this.setData({
            list: list,
            listCur: list[0]
        })
    },
    onShow(){
        for(let i=0;i<app.globalData.chatting.length;i++)
        {
            if(app.globalData.chatting[i].isRead==false)
            {
                    //显示小红点
                    wx.showTabBarRedDot({

                        index: 3,
                
                    });
            }
        }
    },
    onReady() {
        wx.hideLoading()
    },
    tabSelect(e) {
        this.setData({
            TabCur: e.currentTarget.dataset.id,
            MainCur: e.currentTarget.dataset.id,
            VerticalNavTop: (e.currentTarget.dataset.id - 1) * 50
        })
    },
    VerticalMain(e) {
        let that = this;
        let list = this.data.list;
        let tabHeight = 0;
        if (this.data.load) {
            for (let i = 0; i < list.length; i++) {
                let view = wx.createSelectorQuery().select("#main-" + list[i].id);
                view.fields({
                    size: true
                }, data => {
                    list[i].top = tabHeight;
                    tabHeight = tabHeight + data.height;
                    list[i].bottom = tabHeight;
                }).exec();
            }
            that.setData({
                load: false,
                list: list
            })
        }
        let scrollTop = e.detail.scrollTop + 20;
        for (let i = 0; i < list.length; i++) {
            if (scrollTop > list[i].top && scrollTop < list[i].bottom) {
                that.setData({
                    VerticalNavTop: (list[i].id - 1) * 50,
                    TabCur: list[i].id
                })
                return false
            }
        }
    },
    navigateTo(e) {
        // console.log("准备进行跳转");
        // console.log(e.currentTarget.dataset.gid);
        wx.navigateTo({
            url: '/pages/detail/detail?_id=' + e.currentTarget.dataset.gid
        });
    }
})
