Page({
    data: {
        //列表滑动方向
        ListTouchDirection: null,
        //商品数据
        goodsData: [],
    },
    onLoad: function (options) {
        this.showLoadingModal()
        this.initGoodsData();
    },
    onReady: function () {

    },
    //!!!列表滑动部分
    // ListTouch触摸开始
    ListTouchStart(e) {
        this.setData({
            ListTouchStart: e.touches[0].pageX
        })
    },

    // ListTouch计算方向
    ListTouchMove(e) {
        //这里加上30是因为如果是0的话，很容易就能滑动，容易造成误滑动
        if (e.touches[0].pageX - this.data.ListTouchStart > 60) {
            this.setData({
                ListTouchDirection: 'right'
            });
        } else if (e.touches[0].pageX - this.data.ListTouchStart < -70) {
            this.setData({
                ListTouchDirection: 'left'
            });
        }
    },

    // ListTouch计算滚动
    ListTouchEnd(e) {
        if (this.data.ListTouchDirection === 'left') {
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

//初始化商品数据
    initGoodsData() {
        wx.cloud.callFunction({
            name: 'userGetAllIssue',
        }).then((res) => {
            // console.log(res.result);
            this.setData({
                goodsData: res.result,
            });
            this.hideLoadingModal();
            //教会用户滑动页面
            setTimeout(() => {
                if (this.data.goodsData.length > 0) {
                    this.setData({
                        modalName: 'move-box-0'
                    })
                    setTimeout(() => {
                        this.setData({
                            modalName: null
                        })
                    }, 1200)
                }
            }, 500)

        })
    },

//等待模态框
//显示loading-modal
    showLoadingModal() {
        this.selectComponent("#modal-loading").showLoadingModal();
    },

//隐藏loading-modal
    hideLoadingModal() {
        this.selectComponent("#modal-loading").hideLoadingModal();
    },

    //更新特定goods的status为2
    updateGoodsStatusTo2ByGid(gid){
        wx.cloud.callFunction({
            name: 'updateGoodsStatusTo2ByGid',
            data:{
                gid: gid
            }
        }).then(console.log);
    }
});
