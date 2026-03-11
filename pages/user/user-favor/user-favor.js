const app = getApp();
Page({
        data: {
            //列表滑动方向
            ListTouchDirection: null,
            //商品数据
            goodsData: [],
            currentGid: '',
            currentIndex: -1,
        },
        onLoad: function (options) {
            this.showLoadingModal();
            wx.setNavigationBarTitle({
                title: '我的收藏'
            });
        },
        onReady: function () {

        },
        onShow: function () {
            // console.log("oh show")
            //刷新数据
            this.initGoodsData();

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
                name: 'getUserFavorGoodsData',
            }).then((res) => {
            //     console.log("获取到云端函数返回的数据");
            //     console.log(res.result);
                this.setData({
                    goodsData: res.result.goodsData,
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
        // updateGoodsStatusTo2ByGid() {
        //     this.hideModal();
        //     wx.cloud.callFunction({
        //         name: 'updateGoodsStatusTo2ByGid',
        //         data: {
        //             gid: this.data.currentGid
        //         }
        //     }).then((res) => {
        //         console.log(res);
        //         wx.showToast({
        //             title: '成功',
        //             icon: 'success',
        //             duration: 1000
        //         });
        //         this.data.goodsData[this.data.currentIndex].status = 2;
        //         this.setData({
        //             goodsData: this.data.goodsData
        //         });
        //         this.clearCurrentGid();
        //     });
        // },
        //删除用户所属的发布gid
        // deleteIssueAndGoods() {
        //     this.toggle();
        //     this.hideModal();
        //     wx.cloud.callFunction({
        //         name: 'userDeleteGoodsByGid',
        //         data: {
        //             gid: this.data.currentGid
        //         }
        //     }).then((res) => {
        //         console.log(res);
        //         wx.showToast({
        //             title: '删除成功',
        //             icon: 'success',
        //             duration: 1000
        //         });
        //
        //         //删除某一个数组
        //         let newGoodsData = [];
        //         for (let i = 0; i < this.data.goodsData.length; i++) {
        //             if (i !== this.data.currentIndex) {
        //                 newGoodsData.push(this.data.goodsData[i]);
        //             }
        //         }
        //
        //         this.setData({
        //             goodsData: newGoodsData
        //         });
        //         this.clearCurrentGid();
        //     });
        // },
        //确认删除
        confirmDeleteFavor(e) {
            this.data.currentGid = e.currentTarget.dataset.gid;
            this.data.currentIndex = e.currentTarget.dataset.index;
            this.toggle();
            // this.setData({
            //     modalName: 'DialogModal2'
            // })
            this.hideModal();
            wx.cloud.callFunction({
                name: 'userDeleteFavorByGid',
                data: {
                    gid: this.data.currentGid
                }
            }).then((res) => {
                //为了避免删除了动画还在执行，所以添加此代码
                this.setData({
                    animation: ''
                });


                console.log(res);
                wx.showToast({
                    title: '删除成功',
                    icon: 'success',
                    duration: 1000
                });

                //更新全局变量
                let newGlobalUserData = JSON.parse(JSON.stringify(app.globalData.userData));
                let newFavorData = [];
                for (let i = 0; i < newGlobalUserData.favor.length; i++) {
                    // console.log("循环")
                    if(newGlobalUserData.favor[i] !== this.data.goodsData[this.data.currentIndex]._id) {
                        newFavorData.push(newGlobalUserData.favor[i]);
                    }
                }
                newGlobalUserData.favor = newFavorData;
                app.updateUserData(newGlobalUserData);

                //删除某一个数组
                let newGoodsData = [];
                for (let i = 0; i < this.data.goodsData.length; i++) {
                    if (i !== this.data.currentIndex) {
                        newGoodsData.push(this.data.goodsData[i]);
                    }
                }

                this.setData({
                    goodsData: newGoodsData
                });
                this.clearCurrentGid();
            });
        },
        //清除currentGid
        clearCurrentGid() {
            this.data.currentGid = '';
            this.data.currentIndex = -1;
        },
        hideModal() {
            this.setData({
                modalName: null
            });
        },
        //动画
        toggle() {
            let that = this;
            that.setData({
                currentIndex: that.data.currentIndex,
                animation: 'slide-left'
            });
            setTimeout(function () {
                if (that.data.animation !== '') {
                    wx.showToast({
                        title: '失败',
                        icon: 'fail',
                        image: '/static/img/fail.png',
                        duration: 1500
                    });
                    that.setData({
                        animation: ''
                    });
                }
            }, 5000)
        },
        //进行跳转函数
        redirectToDetail(e) {
            // console.log("准备进行条状");
            // console.log(e);
            wx.navigateTo({
                url: '/pages/detail/detail?_id='+e.currentTarget.dataset.gid
            }).then(()=>{
                this.data.goodsData[e.currentTarget.dataset.target].view += 1;
                this.setData({
                    goodsData: this.data.goodsData
                });
            });
        },
    },
);
