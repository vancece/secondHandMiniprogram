const changeStatus = async function (id, status) {
    if (!id || !status) {
        return {
            status: 'err',
            errMsg: '',
            content: ''
        }
    }
    const db = wx.cloud.database();
    let result = await db.collection('order').doc(id).update({
        data: {
            status: Number(status)
        }
    });
    return {
        status: 'ok',
        errMsg: '',
        content: ''
    }
}

module.exports = {
    changeStatus: changeStatus
}
