import { Weekday, MealType, MenuItem, UserChoosePackage } from './types';

export const WEEKDAYS: Weekday[] = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7'];
export const MEAL_TYPES: MealType[] = ['Sáng', 'Trưa', 'Chiều'];

export const TIMEFRAMES = [
  { id: 'week', label: '1 Tuần', weeks: 1, description: 'Thích hợp ăn thử, trải nghiệm' },
  { id: 'month', label: '1 Tháng', weeks: 4, description: 'Lựa chọn dài hạn, tiết kiệm hơn' },
];

export const DURATIONS = [
  { id: '5-days', label: '5 Ngày/Tuần', days: 5, description: 'Thứ 2 đến Thứ 6' },
  { id: '6-days', label: '6 Ngày/Tuần', days: 6, description: 'Thứ 2 đến Thứ 7' },
];

export const MEAL_COUNTS = [
  { id: '1-meal', label: '1 Bữa/ngày', count: 1, description: 'Hỗ trợ một bữa ăn healthy' },
  { id: '2-meals', label: '2 Bữa/ngày', count: 2, description: 'Chế độ dinh dưỡng tối ưu' },
  { id: '3-meals', label: '3 Bữa/ngày', count: 3, description: 'Dinh dưỡng chuyên nghiệp toàn diện' },
];

export const USER_CHOOSE_PACKAGE: UserChoosePackage[] = [
  { idWeek: "week", idDay: "5-days", idMeal: "1-meal", price: 280000},
  { idWeek: "week", idDay: "5-days", idMeal: "2-meals", price: 549000},
  { idWeek: "week", idDay: "5-days", idMeal: "3-meals", price: 819000},

  { idWeek: "week", idDay: "6-days", idMeal: "1-meal", price: 329000},
  { idWeek: "week", idDay: "6-days", idMeal: "2-meals", price: 629000},
  { idWeek: "week", idDay: "6-days", idMeal: "3-meals", price: 939000},

  { idWeek: "month", idDay: "5-days", idMeal: "1-meal", price: 1099000},
  { idWeek: "month", idDay: "5-days", idMeal: "2-meals", price: 2149000},
  { idWeek: "month", idDay: "5-days", idMeal: "3-meals", price: 3199000},

  { idWeek: "month", idDay: "6-days", idMeal: "1-meal", price: 1299000},
  { idWeek: "month", idDay: "6-days", idMeal: "2-meals", price: 2399000},
  { idWeek: "month", idDay: "6-days", idMeal: "3-meals", price: 3499000},
]

export const AVG_MEAL_PRICE = 50000;

export const COLORS = ['#4f772d', '#90a955', '#ecf39e', '#e07a5f', '#f2cc8f'];

export const MENU_COORDINATES = [
  // THỨ 2 (T2)
  { day: 'T2', meal: 'Sáng', top: '22%', left: '10.8%', width: '28%', height: '10.4%' },
  { day: 'T2', meal: 'Trưa', top: '22%', left: '39%', width: '28%', height: '10.4%' },
  { day: 'T2', meal: 'Chiều', top: '22%', left: '68.0%', width: '28%', height: '10.4%' },

  // THỨ 3 (T3)
  { day: 'T3', meal: 'Sáng', top: '32.8%', left: '10.8%', width: '28%', height: '10.4%' },
  { day: 'T3', meal: 'Trưa', top: '32.8%', left: '39%', width: '28%', height: '10.4%' },
  { day: 'T3', meal: 'Chiều', top: '32.8%', left: '68.0%', width: '29%', height: '10.4%' },

  // THỨ 4 (T4)
  { day: 'T4', meal: 'Sáng', top: '43.6%', left: '10.8%', width: '28%', height: '10.4%' },
  { day: 'T4', meal: 'Trưa', top: '43.6%', left: '39%', width: '28%', height: '10.4%' },
  { day: 'T4', meal: 'Chiều', top: '43.6%', left: '68.0%', width: '28%', height: '10.4%' },

  // THỨ 5 (T5)
  { day: 'T5', meal: 'Sáng', top: '54.3%', left: '10.8%', width: '28%', height: '10.4%' },
  { day: 'T5', meal: 'Trưa', top: '54.3%', left: '39%', width: '28%', height: '10.4%' },
  { day: 'T5', meal: 'Chiều', top: '54.3%', left: '68.0%', width: '28%', height: '10.4%' },

  // THỨ 6 (T6)
  { day: 'T6', meal: 'Sáng', top: '65.5%', left: '10.8%', width: '28%', height: '10.4%' },
  { day: 'T6', meal: 'Trưa', top: '65.5%', left: '39%', width: '28%', height: '10.4%' },
  { day: 'T6', meal: 'Chiều', top: '65.5%', left: '68.0%', width: '28%', height: '10.4%' },

  // THỨ 7 (T7)
  { day: 'T7', meal: 'Sáng', top: '76.4%', left: '10.8%', width: '28%', height: '10.4%' },
  { day: 'T7', meal: 'Trưa', top: '76.4%', left: '39%', width: '28%', height: '10.4%' },
  { day: 'T7', meal: 'Chiều', top: '76.4%', left: '68.0%', width: '28%', height: '10.4%' },
];

export const DISTRICT_FEES = [
  { id: "Quận 1", name: "Quận 1" },
  { id: "Quận 2", name: "Quận 2" },
  { id: "Quận 3", name: "Quận 3" },
  { id: "Quận 4", name: "Quận 4" },
  { id: "Quận 5", name: "Quận 5" },
  { id: "Quận 6", name: "Quận 6" },
  { id: "Quận 7", name: "Quận 7" },
  { id: "Quận 8", name: "Quận 8" },
  { id: "Quận 10", name: "Quận 10" },
  { id: "Quận 11", name: "Quận 11" },
  { id: "Quận 12", name: "Quận 12" },

  { id: "Q.Tân Bình", name: "Q.Tân Bình" },
  { id: "Q.Tân Phú", name: "Q.Tân Phú" },
  { id: "Q.Bình Thạnh", name: "Q.Bình Thạnh" },
  { id: "Q.Phú Nhuận", name: "Q.Phú Nhuận" },
  { id: "Q.Gò Vấp", name: "Q.Gò Vấp" },
  { id: "Q.Bình Tân", name: "Q.Bình Tân" },

  { id: "TP Thủ Đức", name: "TP Thủ Đức" },

  { id: "H.Bình Chánh", name: "H.Bình Chánh" },
  { id: "H.Củ Chi", name: "H.Củ Chi" },
  { id: "H.Hóc Môn", name: "H.Hóc Môn" },
  { id: "H.Nhà Bè", name: "H.Nhà Bè" },
  { id: "H.Cần Giờ", name: "H.Cần Giờ" },
];

export const MOCK_MEAL_DATA: MenuItem[] = [
      { id: 1, weekday: "T2", mealType: "Sáng", dishName: "Sandwich neo nạc sốt sữa chua táo", image: "https://res.cloudinary.com/dst8bybiw/image/upload/v1782052728/sandwichucga_fp25vi.png", price: 100000 },
      { id: 2, weekday: "T2", mealType: "Trưa", dishName: "Bún gạo lứt bò xào hành tây", image: "https://res.cloudinary.com/dst8bybiw/image/upload/v1783350221/bungaolutnuoctuongbokho_ifkkzo.png", price: 100000 },
      { id: 3, weekday: "T2", mealType: "Chiều", dishName: "Heo nạc áp chảo sả + bí ngòi", image: "https://res.cloudinary.com/dst8bybiw/image/upload/v1781522310/boapchaobido_j985nb.png", price: 100000 },

      { id: 4, weekday: "T3", mealType: "Sáng", dishName: "Protein gà hấp gừng trứng đậu que", image: "https://res.cloudinary.com/dst8bybiw/image/upload/v1779784844/PROTEINLUOC_dvzojp.png", price: 100000 },
      { id: 5, weekday: "T3", mealType: "Trưa", dishName: "Nui gạo lứt tôm sốt sa tế", image: "https://res.cloudinary.com/dst8bybiw/image/upload/v1791893774/nuigaoluttomsotchanhday_k3kfj7.png", price: 100000 },
      { id: 6, weekday: "T3", mealType: "Chiều", dishName: "Salad gà lê sốt chanh dây", image: "https://res.cloudinary.com/dst8bybiw/image/upload/v1797937677/saladgalesotchanhday_aiayws.png", price: 100000 },

      { id: 7, weekday: "T4", mealType: "Sáng", dishName: "Khoai lang nghiến, chuối, bắp, yến mạch", image: "https://res.cloudinary.com/dst8bybiw/image/upload/v1795837185/khoailangnghienbapchuoiyenmach_egr7i2.png", price: 100000 },
      { id: 8, weekday: "T4", mealType: "Trưa", dishName: "Cơm gạo lứt heo viên sốt tiêu đen", image: "https://res.cloudinary.com/dst8bybiw/image/upload/v1797937677/comgaolutheoviensottieuden_l14d92.png", price: 100000 },
      { id: 9, weekday: "T4", mealType: "Chiều", dishName: "Salad heo áp chảo táo xanh", image: "https://res.cloudinary.com/dst8bybiw/image/upload/v1780469850/saladbo_dz1qyy.png", price: 100000 },

      { id: 10, weekday: "T5", mealType: "Sáng", dishName: "Salad bò thơm", image: "https://res.cloudinary.com/dst8bybiw/image/upload/v1779785349/saladbotrung_kyyzk0.png", price: 100000 },
      { id: 11, weekday: "T5", mealType: "Trưa", dishName: "Mì ức gà rau củ", image: "https://res.cloudinary.com/dst8bybiw/image/upload/v1790007783/hutieugaolutucgasotcachua_hjvuhu.png", price: 100000 },
      { id: 12, weekday: "T5", mealType: "Chiều", dishName: "Bò xào cần tây và nấm đùi gà", image: "https://res.cloudinary.com/dst8bybiw/image/upload/v1797937677/boxaocantayvanamduiga_wmrcpd.png", price: 100000 },

      { id: 13, weekday: "T6", mealType: "Sáng", dishName: "Protein trứng và thịt gà", image: "https://res.cloudinary.com/dst8bybiw/image/upload/v1797429937/hopucgahap_bb7zbw.png", price: 100000 },
      { id: 14, weekday: "T6", mealType: "Trưa", dishName: "Cơm gạo lứt bò sốt tiêu đen", image: "https://res.cloudinary.com/dst8bybiw/image/upload/v1791893774/comgaolutbosottieuden_jsy3d3.png", price: 100000 },
      { id: 15, weekday: "T6", mealType: "Chiều", dishName: "Salad ức gà", image: "https://res.cloudinary.com/dst8bybiw/image/upload/v1780851279/saladucgatraicay_qgj59i.png", price: 100000 },
      
      { id: 16, weekday: "T7", mealType: "Sáng", dishName: "Khoai lang hấp và trứng luộc", image: "https://res.cloudinary.com/dst8bybiw/image/upload/v1797937677/khoailanghapvatrungluoc_me2pah.png", price: 100000 },
      { id: 17, weekday: "T7", mealType: "Trưa", dishName: "Cơm gạo lứt heo xào rau củ", image: "https://res.cloudinary.com/dst8bybiw/image/upload/v1795837185/comgaolutheoxaokimchi_hdxaub.png", price: 100000 },
      { id: 18, weekday: "T7", mealType: "Chiều", dishName: "Chả cá áp chảo bông cải", image: "https://res.cloudinary.com/dst8bybiw/image/upload/v1780851010/chacaapchao_qqnmdc.png", price: 100000 },
    ];

export const TIME_DELIVERY = [
  { id:"7:00", name: '7:00' },
  { id:"7:30", name: '7:30' },
  { id:"8:00", name: '8:00' },
  { id:"8:30", name: '8:30' },
  { id:"9:00", name: '9:00' },
  { id:"9:30", name: '9:30' },
  { id:"10:00", name: '10:00' },
  { id:"10:30", name: '10:30' },
  { id:"11:00", name: '11:00' },
  { id:"11:30", name: '11:30' },
  { id:"12:00", name: '12:00' },
  { id:"12:30", name: '12:30' },
  { id:"13:00", name: '13:00' },
  { id:"13:30", name: '13:30' },
  { id:"14:00", name: '14:00' },
  { id:"14:30", name: '14:30' },
  { id:"15:00", name: '15:00' },
  { id:"15:30", name: '15:30' },
  { id:"16:00", name: '16:00' },
  { id:"16:30", name: '16:30' },
  { id:"17:00", name: '17:00' },
];