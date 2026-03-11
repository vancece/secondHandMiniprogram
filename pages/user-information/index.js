/*
 * @Descripttion: 
 * @version: 
 * @Author: Ghost
 * @Date: 2020-08-15 12:57:59
 * @LastEditors: Ghost
 * @LastEditTime: 2020-08-22 21:39:03
 */
// pages/user-information/index.js
const app = getApp();

Page({

    /**
     * 页面的初始数据
     */
    data: {
        myInfo: {},
        picker: ['未知', '男', '女'],
    },

    /**
     * 生命周期函数--监听页面加载
     */
    onLoad: function (options) {
        //console.log("触发onload");
        //var obj2 = JSON.parse(JSON.stringify(obj1))
        this.setData({
            myInfo: JSON.parse(JSON.stringify(app.globalData.userData))
        })
        // console.log(this.data.myInfo);
    },


    //性别
    PickerChange(e) {
        //console.log(e);
        let gender = "myInfo.gender";
        this.setData({
            [gender]: Number(e.detail.value)
        })
    },

    nickName(e) {
        let username = "myInfo.username";
        this.setData({
            [username]: e.detail.value
        })
    },
    country(e) {
        let country = "myInfo.country";
        this.setData({
            [country]: e.detail.value
        })
    },
    city(e) {
        let city = "myInfo.city";
        this.setData({
            [city]: e.detail.value
        })
    },
    province(e) {
        let province = "myInfo.province";
        this.setData({
            [province]: e.detail.value
        })
    },
    schoolName(e) {
        let schoolName = "myInfo.schoolName";
        this.setData({
            [schoolName]: e.detail.value
        })
    },
    campus(e) {
        let campus = "myInfo.campus";
        this.setData({
            [campus]: e.detail.value
        })
    },
    major(e) {
        let major = "myInfo.major";
        this.setData({
            [major]: e.detail.value
        })
    },
    class(e) {
        let class1 = "myInfo.class";
        this.setData({
            [class1]: e.detail.value
        })
    },
    telephone(e) {
        let telephone = "myInfo.telephone";
        this.setData({
            [telephone]: e.detail.value
        })
    },
    async save() {
        //检查表单内容是否符合语义,其中，国家一项可以设置为空
        const Req = require("../../moudles/req/req.js")

        //1.检查省份、城市、学校、学院、专业是否至少含有一个中文
        if (!(Req.atLeastHaveOneChineseLabel(this.data.myInfo.province) &&
            Req.atLeastHaveOneChineseLabel(this.data.myInfo.city) &&
            Req.atLeastHaveOneChineseLabel(this.data.myInfo.schoolName) &&
            Req.atLeastHaveOneChineseLabel(this.data.myInfo.campus) &&
            Req.atLeastHaveOneChineseLabel(this.data.myInfo.major))) {
            wx.showToast({
                title: '请检查省份、城市、学校、学院、专业是否至少含有一个中文',
                icon: 'none',
                duration: 2000
            });
            return;
        }

        //2.检查昵称、班级、是否为空
        if (this.data.myInfo.username === null || this.data.myInfo.username === ''
            || this.data.myInfo.class === null || this.data.myInfo.class === '') {
            wx.showToast({
                title: '请检查昵称、班级是否为空',
                icon: 'none',
                duration: 2000
            });

            return;
        }

        //.如果手机号不为空，进行检查
        if (this.data.myInfo.telephone !== '') {
            if (!Req.isTelephone(this.data.myInfo.telephone)) {
                wx.showToast({
                    title: '请检查手机号码的格式',
                    icon: 'none',
                    duration: 2000
                });

                return;
            }
        }

        //4.进行语义上的检查
        let checkSequence = this.data.myInfo.username + this.data.myInfo.country
            + this.data.myInfo.province + this.data.myInfo.city + this.data.myInfo.schoolName
            + this.data.myInfo.campus + this.data.myInfo.major + this.data.myInfo.class;
        const evilTextCheck = require("../../moudles/evilTextCheck/evilTextCheck.js");
        let result = await evilTextCheck.evilTextCheck(checkSequence);
        if (!result.result) {
            wx.showToast({
                title: '含有敏感词汇' + result.evilWord,
                icon: 'none',
                duration: 2000
            });

            return;
        }

        app.updateUserData(this.data.myInfo);
        await wx.cloud.callFunction({
            // 云函数名称
            name: 'resetUserData',
            // 传给云函数的参数
            data: {
                userData: this.data.myInfo
            },
            success: function (res) {
                // console.log(res) // 3
            },
            fail: console.error
        })
        // console.log(app.globalData.userData);
        //console.log(getApp().globalData.userData);
        wx.showToast({
            title: '保存信息成功',
            icon: 'success',
            duration: 2000
        })
    }
})
