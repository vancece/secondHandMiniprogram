/*
* @Author: vancece
* @Time: 2020/10/24 16:57
* @ChangeTime: 2020/10/24 16:57
* @Declaration: 改变商品的交易状态
*/
const changeStatusByGoodsId = async function (goodsId, status) {
    console.log("goodsId")
    console.log(goodsId)
    if (!goodsId || goodsId === '' || !status || status === '') {
        return {
            status: 'err',
            errMsg: '传入的goodsId或status为空',
            content: ''
        }
    }

    const db = wx.cloud.database();
    let result = await db.collection('goods').doc(goodsId).update({
        data: {
            status: Number(status)
        }
    });

    return {
        status: 'ok',
        errMsg: result.errMsg,
        content: ''
    }
}

module.exports = {
    changeStatusByGoodsId: changeStatusByGoodsId
}
