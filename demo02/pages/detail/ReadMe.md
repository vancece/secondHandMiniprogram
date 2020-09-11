### 注意，goodsData的留言信息必须从数据库传入正确的数据格式，如下面所示
```json
{
  "comment": [
    {
      "commenterOpenid": "o78Ah5db2_rU17LsTYArtsmMocf8",
      "message": "大爷在这儿",
      "time": "2020年8月17日14点52分",
      "*****username": "大爷",
      "****identified": true,
      "*****imageUrl": "https://thirdwx.qlogo.cn/mmopen/vi_32/VCibicCsgOTabsCvClDsvkvhqpl9Cgt8aic2xYJxZEibSUmID8WzMEXAucReRddgBon7LCp2eiaf6iad8NMt6XRBM5oA/132",
      "response": [
        {
          "responderOpenid": "o78Ah5ev393S0TztSYjY11HUYVpM",
          "message": "爸爸好",
          "time": "2020年8月17日14点52分",
          "****imageUrl": "https://thirdwx.qlogo.cn/mmopen/vi_32/DYAIOgq83epw08kkxQNnbELpp2PySBIplwt2hiaYSBQLZ7BmfApPVteUQsCpYsQsf8K1lSPiaH7Ew8qaicibgiaicp0g/132",
          "****username": "儿子",
          "****identified": true,
          "secondResponse": [
            {
              "responderOpenid": "o78Ah5db2_rU17LsTYArtsmMocf8",
              "toOpenid": "o78Ah5ev393S0TztSYjY11HUYVpM",
              "message": "不 我是你大爷",
              "****username": "大爷",
              "****identified": true,
              "****toUsername": "你妹",
              "****imageUrl": "https://thirdwx.qlogo.cn/mmopen/vi_32/DYAIOgq83epw08kkxQNnbELpp2PySBIplwt2hiaYSBQLZ7BmfApPVteUQsCpYsQsf8K1lSPiaH7Ew8qaicibgiaicp0g/132"
            }
          ]
        }
      ]
    }
  ]
}

```

### 其中，加了*号的代表这个数据字段需要通过云开发后台自动生成，因为用户的头像、用户的名称可能改变，还有用户的认证信息等等，这些都需要通过后台进行数据段的加工，所以，在原本的数据库中，这些加了/*号的字段是不存在的

