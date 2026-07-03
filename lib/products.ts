export interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  color: string;
  sizes: string[];
  image: string;
  description: string;
}

export const products: Product[] = [
  {
    id: "1",
    name: "简约纯棉T恤",
    price: 59.0,
    category: "T-Shirts",
    color: "白色",
    sizes: ["S", "M", "L", "XL"],
    image: "/products/tshirt-01.jpg",
    description: "柔软透气纯棉面料，基础款版型，百搭实穿"
  },
  {
    id: "2",
    name: "印花圆领T恤",
    price: 79.0,
    category: "T-Shirts",
    color: "黑色",
    sizes: ["S", "M", "L", "XL"],
    image: "/products/tshirt-02.jpg",
    description: "胸前个性印花图案，潮流圆领设计，街头风必备"
  },
  {
    id: "3",
    name: "条纹短袖T恤",
    price: 69.0,
    category: "T-Shirts",
    color: "藏青",
    sizes: ["S", "M", "L", "XL"],
    image: "/products/tshirt-03.jpg",
    description: "经典条纹元素，舒适棉质面料，休闲度假首选"
  },
  {
    id: "4",
    name: "宽松落肩T恤",
    price: 89.0,
    category: "T-Shirts",
    color: "灰色",
    sizes: ["S", "M", "L", "XL"],
    image: "/products/tshirt-04.jpg",
    description: "oversize落肩剪裁，慵懒随性风格，男女同款"
  },
  {
    id: "5",
    name: "修身直筒牛仔裤",
    price: 129.0,
    category: "Pants",
    color: "深蓝",
    sizes: ["S", "M", "L", "XL"],
    image: "/products/pants-01.jpg",
    description: "经典直筒版型，弹力丹宁面料，修饰腿型显高显瘦"
  },
  {
    id: "6",
    name: "休闲工装裤",
    price: 149.0,
    category: "Pants",
    color: "卡其",
    sizes: ["S", "M", "L", "XL"],
    image: "/products/pants-02.jpg",
    description: "多口袋工装设计，耐磨面料，街头潮流与实用并存"
  },
  {
    id: "7",
    name: "高腰阔腿裤",
    price: 119.0,
    category: "Pants",
    color: "黑色",
    sizes: ["S", "M", "L"],
    image: "/products/pants-03.jpg",
    description: "高腰阔腿设计，垂感面料拉长比例，优雅通勤之选"
  },
  {
    id: "8",
    name: "高腰A字半身裙",
    price: 99.0,
    category: "Skirts",
    color: "酒红",
    sizes: ["S", "M", "L"],
    image: "/products/skirt-01.jpg",
    description: "高腰A字版型，显瘦修身，优雅气质轻松拿捏"
  },
  {
    id: "9",
    name: "百褶网纱半身裙",
    price: 139.0,
    category: "Skirts",
    color: "粉色",
    sizes: ["S", "M", "L"],
    image: "/products/skirt-02.jpg",
    description: "梦幻百褶网纱面料，层层叠叠仙气十足，甜美少女风"
  },
  {
    id: "10",
    name: "经典飞行员夹克",
    price: 199.0,
    category: "Jackets",
    color: "军绿",
    sizes: ["S", "M", "L", "XL"],
    image: "/products/jacket-01.jpg",
    description: "复古飞行员版型，罗纹下摆收腰，硬朗帅气街头感十足"
  },
  {
    id: "11",
    name: "翻领风衣外套",
    price: 259.0,
    category: "Jackets",
    color: "卡其",
    sizes: ["S", "M", "L", "XL"],
    image: "/products/jacket-02.jpg",
    description: "双排扣翻领设计，防风面料，经典英伦风优雅大气"
  },
  {
    id: "12",
    name: "法式碎花连衣裙",
    price: 169.0,
    category: "Dresses",
    color: "蓝白",
    sizes: ["S", "M", "L"],
    image: "/products/dress-01.jpg",
    description: "法式方领设计，清新碎花印花，浪漫优雅约会必备"
  },
  {
    id: "13",
    name: "针织修身连衣裙",
    price: 189.0,
    category: "Dresses",
    color: "黑色",
    sizes: ["S", "M", "L"],
    image: "/products/dress-02.jpg",
    description: "高弹针织面料，修身包臀剪裁，简约高级气质穿搭"
  },
  {
    id: "14",
    name: "连帽抽绳卫衣",
    price: 129.0,
    category: "Hoodies",
    color: "灰色",
    sizes: ["S", "M", "L", "XL"],
    image: "/products/hoodie-01.jpg",
    description: "加绒连帽设计，柔软内里，秋冬保暖休闲百搭单品"
  },
  {
    id: "15",
    name: "oversize圆领卫衣",
    price: 119.0,
    category: "Hoodies",
    color: "奶白",
    sizes: ["S", "M", "L", "XL"],
    image: "/products/hoodie-02.jpg",
    description: "宽松落肩圆领版型，纯棉抓绒面料，慵懒舒适日常穿搭"
  },
  {
    id: "16",
    name: "经典白衬衫",
    price: 109.0,
    category: "Shirts",
    color: "白色",
    sizes: ["S", "M", "L", "XL"],
    image: "/products/shirt-01.jpg",
    description: "修身剪裁白衬衫，优质棉质面料，通勤商务百搭经典"
  },
  {
    id: "17",
    name: "格纹翻领衬衫",
    price: 129.0,
    category: "Shirts",
    color: "红黑",
    sizes: ["S", "M", "L", "XL"],
    image: "/products/shirt-02.jpg",
    description: "复古格纹元素，法式翻领设计，文艺休闲个性穿搭"
  },
  {
    id: "18",
    name: "简约帆布托特包",
    price: 79.0,
    category: "Accessories",
    color: "米白",
    sizes: ["One Size"],
    image: "/products/accessory-01.jpg",
    description: "大容量帆布托特包，简约设计，通勤购物环保之选"
  },
  {
    id: "19",
    name: "复古真皮腰带",
    price: 99.0,
    category: "Accessories",
    color: "棕色",
    sizes: ["One Size"],
    image: "/products/accessory-02.jpg",
    description: "头层牛皮材质，复古铜扣设计，提升穿搭质感点睛之笔"
  },
  {
    id: "20",
    name: "针织冷帽",
    price: 49.0,
    category: "Accessories",
    color: "黑色",
    sizes: ["One Size"],
    image: "/products/accessory-03.jpg",
    description: "保暖针织面料，贴合头型，秋冬街拍必备保暖单品"
  },
  {
    id: "21",
    name: "速干运动T恤",
    price: 89.0,
    category: "Sports",
    color: "荧光绿",
    sizes: ["S", "M", "L", "XL"],
    image: "/products/sport-01.jpg",
    description: "速干透气面料，运动排汗，跑步健身轻盈舒适无束缚"
  },
  {
    id: "22",
    name: "弹力运动紧身裤",
    price: 109.0,
    category: "Sports",
    color: "黑色",
    sizes: ["S", "M", "L", "XL"],
    image: "/products/sport-02.jpg",
    description: "高弹力紧身设计，提臀收腹，瑜伽跑步运动专属版型"
  },
  {
    id: "23",
    name: "运动卫裤",
    price: 99.0,
    category: "Sports",
    color: "深灰",
    sizes: ["S", "M", "L", "XL"],
    image: "/products/sport-03.jpg",
    description: "宽松运动卫裤，两侧口袋设计，休闲运动两不误"
  }
];

export function getProductById(id: string): Product | undefined {
  return products.find(p => p.id === id);
}

export function getProductsByCategory(category: string): Product[] {
  return products.filter(p => p.category === category);
}

export const categories = [
  "All",
  "T-Shirts",
  "Pants",
  "Skirts",
  "Jackets",
  "Dresses",
  "Hoodies",
  "Shirts",
  "Accessories",
  "Sports"
];
