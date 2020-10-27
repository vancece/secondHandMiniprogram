/*
 * @Descripttion: 
 * @version: 
 * @Author: Ghost
 * @Date: 2020-08-14 17:50:12
 * @LastEditors: Ghost
 * @LastEditTime: 2020-10-26 12:46:56
 */

const app = getApp();
Page({
    data: {
        modalName: '',//记录哪个Modal会弹出来，比如为ModalOne时，显示第一个Modal
        StatusBar: app.globalData.StatusBar,
        CustomBar: app.globalData.CustomBar,
        index: null,
        imgList: [],
        picker: ['电子设备', '二手书', '衣服鞋包', '化妆品', '票券', '运动器材', '其他'],
        myInfo: {},

        //商品对象
        goods: {
            title: "",
            describe: "",
            sort: "",
            hot: 0,
            new: false,
            bargain: true,
            purchasePrice: 0,
            sellingPrice: 0,
            picturesUrl: [],
            status: 1,
            publishTime: "",
            beOverdueTime: "",
            view: 0,

            publicName: '',
            publicTelephone: '',
            publicWechatName: '',
        },

        // @Author: vancece
        // @Time: 2020/9/11 21:06
        // @ChangeTime: 2020/9/11 21:06
        // @Declaration: 增加记录按钮是否失效的变量
        buttonActive: true,
    },

// },
    //頁面加載生命週期函數
    onLoad: async function () {
        //如果用户已经修改了个人资料，存在手机号的话，公开信息自动填写手机号
        if (app.globalData.userDataInitFinished) {
            let publicWechatName = "goods.publicWechatName";
            let publicTelephone = "goods.publicTelephone";
            let publicName = "goods.publicName";
            this.setData({
                [publicName]: app.globalData.userData.username,
                [publicTelephone]: Number(app.globalData.userData.telephone),
                [publicWechatName]: Number(app.globalData.userData.telephone),
            });
        }

    },

    onShow() {
        for (let i = 0; i < app.globalData.chatting.length; i++) {
            if (app.globalData.chatting[i].isRead == false) {
                //显示小红点
                wx.showTabBarRedDot({

                    index: 3,

                });
            }
        }
    },
    //处理图片
    ChooseImage(format, data) {
        wx.chooseImage({
            count: 8, //默认9
            // sizeType: ['original', 'compressed'], //可以指定是原图还是压缩图，默认二者都有
            sizeType: ['compressed'], //可以指定是原图还是压缩图，默认二者都有
            sourceType: ['album', 'camera'], //从相册选择
            success: (res) => {
                if (this.data.imgList.length !== 0) {
                    this.setData({
                        imgList: this.data.imgList.concat(res.tempFilePaths)
                    }, data)
                } else {
                    this.setData({
                        imgList: res.tempFilePaths
                    })
                }
            }
        });
    },
    ViewImage(e) {
        wx.previewImage({
            urls: this.data.imgList,
            current: e.currentTarget.dataset.url
        });
    },
    DelImg(e) {
        wx.showModal({
            title: '确认',
            content: '确定这删除张图片吗',
            cancelText: '取消',
            confirmText: '确定',
            success: res => {
                if (res.confirm) {
                    this.data.imgList.splice(e.currentTarget.dataset.index, 1);
                    this.setData({
                        imgList: this.data.imgList
                    })
                }
            }
        })
    },

    // 商品标题
    title(e) {
        let title = "goods.title";
        this.setData({
            [title]: e.detail.value
        })
    },
    //商品详情的输入框
    goodsDetail(e) {
        // console.log(e);
        let describe = "goods.describe";
        this.setData({
            [describe]: e.detail.value
        })
    },

    //商品分类
    PickerChange(e) {
        // console.log(e);
        this.setData({
            index: e.detail.value
        })
        let sort = "goods.sort";
        this.setData({
            [sort]: this.data.picker[e.detail.value]
        })
    },

    // 是否全新
    isNew(e) {
        //console.log(e);
        let isnew = "goods.new";
        this.setData({
            [isnew]: e.detail.value
        })
    },

    // 不接受还价
    isBargain(e) {
        // console.log(e);
        let isBargain = "goods.bargain";
        this.setData({
            [isBargain]: e.detail.value
        })
    },

    // 购入价
    purchasePrice(e) {
        //console.log(e);
        let purchasePrice = "goods.purchasePrice";
        this.setData({
            [purchasePrice]: Number(e.detail.value)
        })
    },

    //现卖价
    sellingPrice(e) {
        //console.log(e);
        let sellingPrice = "goods.sellingPrice";
        this.setData({
            [sellingPrice]: Number(e.detail.value)
        })
    },
    publicName(e) {
        //console.log(e);
        let publicName = "goods.publicName";
        this.setData({
            [publicName]: e.detail.value
        })
    },
    publicTelephone(e) {
        //console.log(e);
        let publicTelephone = "goods.publicTelephone";
        this.setData({
            [publicTelephone]: e.detail.value
        })
    },
    publicWechatName(e) {
        //console.log(e);
        let publicWechatName = "goods.publicWechatName";
        this.setData({
            [publicWechatName]: e.detail.value
        })
    },

    //点击发布
    async release() {
        this.changeButtonActive(false);
        console.log(this.data.goods);
        //判断有没有输入
        if (this.data.goods.title === "") {
            wx.showToast({
                title: '标题无效',
                icon: 'none',
                duration: 2000
            });
            this.changeButtonActive(true);
            return;
        }
        if (this.data.goods.describe === "") {
            wx.showToast({
                title: '描述无效',
                icon: 'none',
                duration: 2000
            });
            this.changeButtonActive(true);
            return;
        }
        if (this.data.imgList.length === 0) {
            wx.showToast({
                title: '图片无效',
                icon: 'none',
                duration: 2000
            });
            this.changeButtonActive(true);
            return;
        }
        if (this.data.goods.sort === "") {
            wx.showToast({
                title: '分类无效',
                icon: 'none',
                duration: 2000
            });
            this.changeButtonActive(true);
            return;
        }

        if (!this.isPositiveNumber(this.data.goods.purchasePrice)) {
            wx.showToast({
                title: '请输入正确的购买价格',
                icon: 'none',
                duration: 2000
            });
            this.changeButtonActive(true);
            return;
        } else if (this.data.goods.purchasePrice > 100000) {
            wx.showToast({
                title: '购价超出最大值',
                icon: 'none',
                duration: 2000
            });
            this.changeButtonActive(true);
            return;
        }

        if (!this.isPositiveNumber(this.data.goods.sellingPrice)) {
            wx.showToast({
                title: '请输入正确的售出价格',
                icon: 'none',
                duration: 2000
            });
            this.changeButtonActive(true);
            return;
        } else if (this.data.goods.purchasePrice > 100000) {
            wx.showToast({
                title: '售价太高了，买不起呀',
                icon: 'none',
                duration: 2000
            });
            this.changeButtonActive(true);
            return;
        }

        // /*
        // * @Author: vancece
        // * @Time: 2020/10/21 19:17
        // * @ChangeTime: 2020/10/21 19:17
        // * @Declaration: 添加公开信息验证
        // */
        //手机号码正则表达式
        const telephoneReq = /^(((13[0-9]{1})|(14[0-9]{1})|(15[0-9]{1})|(16[0-9]{1})|(18[0-9]{1})|(19[0-9]{1})|(17[0-9]{1}))+\d{8})$/;
        //检查手机号码的有效性
        if (!(this.data.goods.publicTelephone === '' || this.data.goods.publicTelephone === 0)&& !telephoneReq.test(this.data.goods.publicTelephone)) {
            wx.showToast({
                title: '手机电话号码格式无效',
                icon: 'none',
                duration: 2000
            });
            this.changeButtonActive(true);
            return;
        }

        //检查公开信息是否满足“微信、手机号、姓名，其中，微信号或手机号必须公开一项”
        if (this.data.goods.publicName === '' || (this.data.goods.publicTelephone === '' && this.data.goods.publicWechatName === '')) {
            wx.showToast({
                title: '请检查公开信息',
                icon: 'none',
                duration: 2000
            });
            this.changeButtonActive(true);
            return;
        }

        // 0、正常；1、政治；2、色情；3、辱骂/低俗；4、暴恐/毒品；5、广告/灌水；6、迷信/邪教；7、其他违法（如跨站追杀/恶意竞争等）；8、综合；9、联系方式/链接 EvilKeywords（恶意关键词组）
        // let EvilWord = '';
        // title: "",
        //     describe: "",
        //     sort: "",
        //     hot: 0,
        //     new: false,
        //     bargain: true,
        //     purchasePrice: 0,
        //     sellingPrice: 0,
        //     picturesUrl: [],
        //     status: 1,
        //     publishTime: "",
        //     beOverdueTime: "",
        //     view: 0,
        //
        //     publicName: '',
        //     publicTelephone: '',
        //     publicWechatName: '',
        let checkWord = this.data.goods.title + this.data.goods.describe + this.data.goods.publicName + this.data.goods.publicWechatName;
        wx.serviceMarket.invokeService({
            service: 'wxee446d7507c68b11',
            api: 'msgSecCheck',
            data: {
                "Action": "TextApproval",
                "Text": checkWord
            },
        }).then(res => {
            let result = res.data.Response;
            let EvilToken;
            if (result.EvilTokens.length === 0) {
                // console.log("毫无罪恶");

                this.upload();

            }
            for (let i = 0; i < result.EvilTokens.length; ++i) {
                EvilToken = result.EvilTokens[i];
                console.log(EvilToken);
                if (EvilToken.EvilType in [1, 2, 3, 4, 6, 7, 8]) {
                    // console.log("罪恶至极");
                    console.log(EvilToken.EvilKeywords[0]);
                    wx.showToast({
                        title: '含有敏感词汇： ' + EvilToken.EvilKeywords[0],
                        icon: 'none',
                        duration: 2000
                    });
                    this.changeButtonActive(true);
                    return;
                }
            }
        });

    },

    //上传
    async upload() {
        //显示等在加载框
        this.showLoadingModal();
        var randomName = require("../../moudles/randomName.js")

        //上传图片，返回文件id，存储文件id
        var tmp;
        for (let i = 0; i < this.data.imgList.length; i++) {
            //压缩图片
            tmp = await wx.compressImage({
                src: this.data.imgList[i], // 图片路径
                quality: 50 // 压缩质量
            })
            //随机路径
            var tmpUrl = randomName.wxuuid() + ".png";
            // 上传到云端
            var tmp1 = await wx.cloud.uploadFile({
                cloudPath: tmpUrl, // 上传至云端的路径
                filePath: tmp.tempFilePath, // 小程序临时文件路径
            })
            this.data.goods.picturesUrl.push(tmp1.fileID);

            //检查图片是否含有敏感的信息
            //^^^^^^^^^^这个代码可能会超时！！！！！！！！！！
            let res = await this.checkImg(tmp.tempFilePath);
            if (!res) {
                wx.showToast({
                    title: '图片' + i + '包含敏感信息',
                    icon: 'none',
                    duration: 2000
                });
                //清除图片
                this.setData({
                    imgList: []
                })
                this.hideLoadingModal();
                this.changeButtonActive(true);
                return;
            } else {
                wx.showToast({
                    title: '图片' + i + '通过敏感检测',
                    icon: 'none',
                    duration: 2000
                });
            }
        }


        //进行上传
        console.log("进行上传");
        // 如果已经是最后一个的话，那么就进行上传
        this.changeButtonActive(false);
        wx.cloud.callFunction({
            // 云函数名称
            name: 'release',
            // 传给云函数的参数
            data: {
                goods: this.data.goods
            },
            success: function (res) {
                // <!--
                // * @CreatedTime: 2020/8/22 15:14
                // * @FileName: index
                // * @FilePath: I:\WeiXin\ershougou\demo02\pages\release\index.js
                // * @Author: vancece
                // * @Email: vancece@outlook.com
                // * @LastChangeTime: 2020年9月11日21:14:09
                // * @Declaration: 如果发布成功传参数并跳转到detail页面
                // -->
                //重定向页面
                // console.log("即将跳转")
                wx.showToast({
                    title: '可通过商品详情页面右上角订阅交易推送噢~',
                    icon: 'none',
                    duration: 2000
                });
                setTimeout(() => {
                    const redirectUrl = "/pages/detail/detail" + "?" + "_id=" + res.result._id;
                    wx.redirectTo({
                        url: redirectUrl
                    });
                }, 1000);
            },
            fail: function (res) {
                console.log(res);
                this.hideLoadingModal();
                this.changeButtonActive(true);
                wx.showToast({
                    title: '上传失败',
                    icon: 'fail',
                    duration: 1000
                });
            }
        });
    },
    // @Author: vancece
    // @Time: 2020/9/11 21:18
    // @ChangeTime: 2020/9/11 21:18
    // @Declaration:
    //修改button有效性
    changeButtonActive(isActive) {
        this.setData({
            buttonActive: isActive
        });
    },
    //显示loading-modal
    showLoadingModal() {
        this.selectComponent("#modal-loading").showLoadingModal();
    },
    //隐藏loading-modal
    hideLoadingModal() {
        this.selectComponent("#modal-loading").hideLoadingModal();
    },
    // /*
    // * @Author: vancece
    // * @Time: 2020/10/21 18:45
    // * @ChangeTime: 2020/10/21 18:45
    // * @Declaration: 添加表单公开信息
    // */
    //如果公开信息栏的问题按钮被按到的话
    questionButtonClick() {
        this.setData({
            modalName: 'ModalOne'
        })
    },

    //隐藏模态框，可以被多个Modal公共调用
    hideModal() {
        this.setData({
            modalName: ''
        })
    },

    //判断是否是正数
    isPositiveNumber(target) {
        const positiveNumber = /^[+]{0,1}[1-9]\d*$|^[+]{0,1}(0\.\d*[1-9])$|^[+]{0,1}([1-9]\d*\.\d*[1-9])$/;
        return positiveNumber.test(target);
    },

    //图片敏感信息检测
    async checkImg(path) {
        //1.先将图片转为base64编码
        return new Promise(resolve => {
            wx.getFileSystemManager().readFile({
                filePath: path, //选择图片返回的相对路径
                encoding: 'base64', //编码格式
                success: res => { //成功的回调
                    //2.进行图片敏感信息测试
                    // console.log('data:image/png;base64,' + res.data);
                    let base64Code = res.data;
                    console.log("长度");
                    console.log(base64Code.length);
                    //222222222222222222222222222222222222222222222蛋疼
                    if(base64Code.length > 188628) {
                        resolve(true);
                        return ;
                    }
                    wx.serviceMarket.invokeService({
                        service: 'wxee446d7507c68b11',
                        api: 'imgSecCheck',
                        data: {
                            "Action": "ImageModeration",
                            //要检查的敏感信息的内容
                            "Scenes": ["PORN", "POLITICS", "TERRORISM"],
                            // "Scenes": ["PORN"],
                            "ImageBase64": base64Code,
                        },
                    }).then(res => {
                        console.log("checkFinished");
                        console.log(res.data.Response);
                        if (res.data.Response.PornResult !== null && res.data.Response.PornResult.Suggestion !== 'PASS'
                            || (res.data.Response.PoliticsResult !== null && res.data.Response.Suggestion !== 'PASS')
                            || (res.data.Response.DisgustResult !== null) && res.data.DisgustResul.Suggestion !== 'PASS') {
                            //如果图片包含敏感信息的话

                            console.log("return false");
                            resolve(false);
                        } else {

                            console.log("return true");
                            resolve(true);
                        }
                    })
                },
                fail: res=>{
                    console.log("fail!!!!!!!!!!!!!!!!!!!!!");
                    console.log(res);
                }
            });
        })


    }

});
