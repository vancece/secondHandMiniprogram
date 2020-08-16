Page({
  data: {
    TabCur: 0,
    scrollLeft:0,
    menus: ["个人护理","感冒用药","清热解毒","妇科用药","养心安神"],
  },
  tabSelect(e) {
    this.setData({
      TabCur: e.currentTarget.dataset.id,
      scrollLeft: (e.currentTarget.dataset.id-1)*60
    })
  },

})