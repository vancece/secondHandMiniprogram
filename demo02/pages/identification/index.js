/*
 * @Descripttion: 
 * @version: 
 * @Author: Ghost
 * @Date: 2020-08-15 15:43:13
 * @LastEditors: Ghost
 * @LastEditTime: 2020-09-19 15:23:38
 */
// pages/identification/index.js
const app = getApp();
Page({

  /**
   * 页面的初始数据
   */
  data: {
    choosePicker: null,
    chooseYear: null,
    chooseschoolYear:null,
    region: ['广东省', '广州市', '海珠区'],
    picker: ['高中', '职高', '专科','本科','硕士','博士'],
    year: ['2020', '2019', '2018','2017','2016','2015','2014','2013','2012','2011','2010'],
    schoolYear: ['两年', '三年', '四年','五年'],

    //上传的对象
    student:{
      name:"",
      idcard:"",
      schoolName:"",
      education:"",
      Enrollment:"",
      educationalSystem:"",
      picturesUrl: [],
      isIdentify:false
    },

    // index: null,
    imgList: [],

    buttonActive: true,

    status:null

  },

  //onload
  onLoad(){
    let that=this;
    const db = wx.cloud.database()
    db.collection('identification').where({
       openid:app.globalData.userData.openid
      //openid:'o78Ah5ev393S0TztSYjY11HUYVpM'
    }).get({
      success: function(res) {
        // console.log(res.data[0].isIdentify);
        that.setData({
          status:res.data[0].isIdentify
        })
       // console.log(that.data.status)
     }
    })
  },

  //获取姓名
  nameDetail(e){
    this.setData({
      ['student.name']:e.detail.value
    })
  },

  //获取身份证
  idcardDetail(e){
    this.setData({
      ['student.idcard']:e.detail.value
    })
  },

  //获取学校名称
  schoolNameDetail(e){
    this.setData({
      ['student.schoolName']:e.detail.value
    })
  },

  RegionChange: function(e) {
    this.setData({
      region: e.detail.value
    })
  },
  PickerChange(e) {
    let that=this
    this.setData({
      choosePicker: e.detail.value,
      ['student.education']:that.data.picker[e.detail.value]
    })
  },
  YearChange(e) {
    let that=this
    this.setData({
      chooseYear: e.detail.value,
      ['student.Enrollment']:that.data.year[e.detail.value]
    })
  },
  schoolYearChange(e) {
    let that=this
    this.setData({
      chooseschoolYear: e.detail.value,
      ['student.educationalSystem']:that.data.schoolYear[e.detail.value]
    })
  },

  
  ChooseImage() {
    wx.chooseImage({
      count: 2, //默认9
      sizeType: ['original', 'compressed'], //可以指定是原图还是压缩图，默认二者都有
      sourceType: ['album'], //从相册选择
      success: (res) => {
        if (this.data.imgList.length != 0) {
          this.setData({
            imgList: this.data.imgList.concat(res.tempFilePaths)
          })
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
      title: '亲爱的同学',
      content: '确定要删除这段回忆吗？',
      cancelText: '再看看',
      confirmText: '再见',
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

  //上传
 async upload(){
    console.log(this.data.student);
    console.log(this.data.imgList);

    let that=this

    this.changeButtonActive(false);
    //判断有没有输入
    // if (this.data.student.name == "") {
    //   wx.showToast({
    //       title: '姓名无效',
    //       icon: 'none',
    //       duration: 2000
    //   });
    //   this.changeButtonActive(true);
    //   return;
    // }
    // if (this.data.student.idcard == "") {
    //   wx.showToast({
    //       title: '身份证无效',
    //       icon: 'none',
    //       duration: 2000
    //   });
    //   this.changeButtonActive(true);
    //   return;
    // }
    // if (this.data.student.schoolName == "") {
    //   wx.showToast({
    //       title: '学校名无效',
    //       icon: 'none',
    //       duration: 2000
    //   });
    //   this.changeButtonActive(true);
    //   return;
    // }
    // if (this.data.student.education == "") {
    //   wx.showToast({
    //       title: '学历无效',
    //       icon: 'none',
    //       duration: 2000
    //   });
    //   this.changeButtonActive(true);
    //   return;
    // }
    // if (this.data.student.Enrollment == "") {
    //   wx.showToast({
    //       title: '入学年份无效',
    //       icon: 'none',
    //       duration: 2000
    //   });
    //   this.changeButtonActive(true);
    //   return;
    // }
    // if (this.data.student.educationalSystem == "") {
    //   wx.showToast({
    //       title: '学制无效',
    //       icon: 'none',
    //       duration: 2000
    //   });
    //   this.changeButtonActive(true);
    //   return;
    // }
    // if (this.data.imgList.length == 0) {
    //   wx.showToast({
    //       title: '上传图片无效',
    //       icon: 'none',
    //       duration: 2000
    //   });
    //   this.changeButtonActive(true);
    //   return;
    // }

    var randomName = require("../../moudles/randomName.js")

    //上传图片，返回文件id，存储文件id
    var tmp;
    for (let i = 0; i < this.data.imgList.length; i++) {
        //压缩图片
        tmp = await wx.compressImage({
            src: this.data.imgList[i], // 图片路径
            quality: 80 // 压缩质量
        })
        //随机路径
        var tmpUrl = randomName.wxuuid() + ".png";
        // 上传到云端
        var tmp1 = await wx.cloud.uploadFile({
            cloudPath: tmpUrl, // 上传至云端的路径
            filePath: tmp.tempFilePath, // 小程序临时文件路径
        })
        this.data.student.picturesUrl.push(tmp1.fileID);
    }
    //console.log(this.data.student.picturesUrl);
    //this.showLoadingModal();
    wx.showLoading({
      title: '上传中...',
    })
    this.changeButtonActive(false);
    wx.cloud.callFunction({
      name: 'identification',
      data:{
        student:this.data.student
      },
      success: function (res) {
      wx.showToast({
          title: '申请成功',
          icon: 'success',
          duration: 1000
      });

      setTimeout(function () {
        //要延时执行的代码
        const redirectUrl = "/pages/user/user";
        wx.reLaunch({
            url: redirectUrl
        });
       }, 1000) //延迟时间 这里是1秒
   

     
      },
      fail: function (res) {
        console.log(res);
       // this.hideLoadingModal();
       that.changeButtonActive(true);
        wx.showToast({
            title: '上传失败',
            icon: 'fail',
            duration: 1000
        });
      },
      complete(){
        wx.hideLoading()
      }
    
    })
    
  },

    //修改button有效性
    changeButtonActive(isActive) {
      this.setData({
          buttonActive: isActive
      });
  },
  // //显示loading-modal
  // showLoadingModal() {
  //     this.selectComponent("#modal-loading").showLoadingModal();
  // },
  // //隐藏loading-modal
  // hideLoadingModal() {
  //     this.selectComponent("#modal-loading").hideLoadingModal();
  // },
  
})