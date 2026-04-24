// 模拟商品数据
const products = [
  {
    id: 1,
    name: 'Apple iPhone 15 Pro',
    price: '7999.00',
    category: '手机数码',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Apple%20iPhone%2015%20Pro%20smartphone%20product%20image&image_size=square_hd'
  },
  {
    id: 2,
    name: 'Samsung Galaxy S24 Ultra',
    price: '8999.00',
    category: '手机数码',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Samsung%20Galaxy%20S24%20Ultra%20smartphone%20product%20image&image_size=square_hd'
  },
  {
    id: 3,
    name: 'MacBook Pro 14英寸',
    price: '12999.00',
    category: '电脑办公',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=MacBook%20Pro%2014%20inch%20laptop%20product%20image&image_size=square_hd'
  },
  {
    id: 4,
    name: 'AirPods Pro 2',
    price: '1899.00',
    category: '手机数码',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=AirPods%20Pro%202%20wireless%20earbuds%20product%20image&image_size=square_hd'
  },
  {
    id: 5,
    name: 'iPad Pro 12.9英寸',
    price: '8999.00',
    category: '平板电脑',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=iPad%20Pro%2012.9%20inch%20tablet%20product%20image&image_size=square_hd'
  },
  {
    id: 6,
    name: 'Nike Air Max 270',
    price: '1099.00',
    category: '运动户外',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Nike%20Air%20Max%20270%20sneakers%20product%20image&image_size=square_hd'
  },
  {
    id: 7,
    name: 'Adidas Ultraboost',
    price: '1299.00',
    category: '运动户外',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Adidas%20Ultraboost%20sneakers%20product%20image&image_size=square_hd'
  },
  {
    id: 8,
    name: 'Canon EOS R5',
    price: '19999.00',
    category: '相机摄影',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Canon%20EOS%20R5%20mirrorless%20camera%20product%20image&image_size=square_hd'
  },
  {
    id: 9,
    name: 'Sony WH-1000XM5',
    price: '2999.00',
    category: '音频设备',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Sony%20WH-1000XM5%20headphones%20product%20image&image_size=square_hd'
  },
  {
    id: 10,
    name: 'Nintendo Switch OLED',
    price: '2299.00',
    category: '游戏设备',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Nintendo%20Switch%20OLED%20gaming%20console%20product%20image&image_size=square_hd'
  }
];
