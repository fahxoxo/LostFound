# 🔍 Lost & Found Application

แอปพลิเคชัน Lost & Found ง่ายๆ สำหรับโพสต์ของหายและให้คนที่อยู่ในบริเวณนั้นช่วยหา

## ✨ ฟีเจอร์หลัก

### 📍 ระบบ Navigation + หน้าหลัก

- **Tab Navigation**: นำทางง่ายระหว่างหน้าหลัก, แผนที่, และหน้าโพสต์
- **Home Screen**: แสดงรายการของหายทั้งหมดในรูปแบบ FlatList
- **Dynamic Routing**: นำทางไปที่รายละเอียดของรายการแต่ละชิ้น

### 📋 FlatList

- แสดงรายการของหายทั้งหมดที่บันทึกไว้
- สามารถ Refresh เพื่อโหลดข้อมูลใหม่
- แต่ละรายการแสดงชื่อ, รายละเอียด, หมวดหมู่ วันที่ และสถานะ

### 🌍 GPS / Map

- ใช้ GPS เพื่อระบุตำแหน่งของเจอของหาย
- แสดงแผนที่พร้อมเครื่องหมายตำแหน่งของแต่ละรายการ
- สามารถคลิกเพื่อดูรายละเอียดและนำทางด้วย Google Maps

### 💾 AsyncStorage

- เก็บรายการของหายไว้ในเครื่องทั้งหมด
- ข้อมูลไม่หายไปแม้ปิดแอพ
- รองรับการบันทึก, อัปเดต, ลบ รายการ

### 📡 Fetch API

- สร้างฟังก์ชัน mock API สำหรับการดึงข้อมูลในอนาคต
- สามารถเชื่อมต่อกับ Backend จริงได้ง่าย
- ตัวอย่างสำหรับการค้นหารายการใกล้เคียงตามระยะทาง

## 📁 โครงสร้างโปรเจค

```
app/
├── _layout.tsx              # Root navigation
├── (tabs)/                  # Tab navigation group
│   ├── _layout.tsx          # Tab configurations
│   ├── index.tsx            # Home page with FlatList
│   ├── add.tsx              # Form to post lost items
│   └── map.tsx              # Map view
├── item/
│   └── [id].tsx             # Item detail page
components/
├── ItemCard.tsx             # UI component for list items
└── MapView.tsx              # Map component
utils/
├── storage.ts               # AsyncStorage operations
├── api.ts                   # API calls & mock data
└── location.ts              # GPS & location operations
types/
└── index.ts                 # TypeScript interfaces
```

## 🚀 เริ่มต้นใช้งาน

### 1. ติดตั้ง Dependencies

```bash
npm install
```

### 2. เชื่อมต่อ Location Permissions

ก่อนใช้ GPS, ต้องมีการอนุญาตสถานที่:

- iOS: ต้องตั้งค่าใน `app.json` และขออนุญาต
- Android: ต้องตั้งค่า permissions ใน `app.json`

### 3. เริ่มต้น Dev Server

```bash
npm start
```

แล้วเลือก:

- `i` สำหรับ iOS Simulator
- `a` สำหรับ Android Emulator
- `w` สำหรับ Web Browser

## 📖 วิธีใช้งาน

### หน้าหลัก (Home)

- ดูรายชื่อเมนูของหายทั้งหมด
- สไลด์เพื่อลบรายการ
- แตะเพื่อดูรายละเอียด

### แผนที่ (Map)

- แสดงตำแหน่งทั้งหมดบนแผนที่
- จุดแดง = ของหาย, จุดเขียว = พบแล้ว
- แตะจุดเพื่อดูรายละเอียดและนำทาง

### โพสต์ (Add)

- กรอกชื่อและรายละเอียดของสิ่งของ
- เลือกหมวดหมู่
- ระบุสถานะ (หายไป / พบแล้ว)
- ระบบจะอัพโหลดตำแหน่ง GPS โดยอัตโนมัติ
- คลิก "โพสต์" เพื่อบันทึก

### รายละเอียดรายการ (Item Detail)

- ดูแผนที่ตำแหน่ง
- ดูข้อมูลทั้งหมด
- คลิก "ดูแผนที่" เพื่อนำทางด้วย Google Maps
- คลิก "แชร์ใน WhatsApp" เพื่อแชร์กับคน

## 🛠️ เทคโนโลยีที่ใช้

- **React Native**: Framework สำหรับสร้าง Mobile App
- **Expo**: Build tool และ development environment
- **Expo Router**: Navigation module
- **TypeScript**: Type-safe JavaScript
- **AsyncStorage**: Local data storage
- **Expo Location**: GPS functionality
- **React Native Maps**: Map integration
- **Expo Haptics**: Haptic feedback

## 📝 ตัวอย่างข้อมูล

แอปมีข้อมูลตัวอย่างอยู่แล้ว:

1. โทรศัพท์มือถือ iPhone สีดำ (Bangkok coordinates)
2. กระเป๋าสีน้ำเงินขนาดกลาง (Bangkok coordinates)

สามารถลบและเพิ่มรายการใหม่ได้ตามต้องการ

## 🔧 ข้อมูลเพิ่มเติม

### AsyncStorage

ข้อมูลเก็บไว้ใน key `@lost_found_items` เป็น JSON array

### Location Permissions

- ต้องขออนุญาติสำหรับเข้าถึง GPS
- iOS: "Allow Once" หรือ "Always"
- Android: Allow when using app

### Map API

- ใช้ Google Maps API สำหรับนำทาง
- ต้องตั้ง API key สำหรับการใช้งานจริง

## 📱 Permissions ที่ต้อง (app.json)

```json
{
  "plugins": [
    [
      "expo-location",
      {
        "locationAlwaysAndWhenInUsePermission": "Allow"
      }
    ]
  ]
}
```

## 🐛 Troubleshooting

### GPS ไม่ทำงาน

- ตรวจสอบว่ามีการอนุญาติตำแหน่ง
- ลองรีเซ็ตแอป
- ตรวจสอบว่า GPS ของอุปกรณ์เปิด

### Map ไม่แสดง

- ตรวจสอบ React Native Maps installation
- ต้องตั้ง Google Maps API key

### AsyncStorage ไม่บันทึก

- ตรวจสอบ AsyncStorage installation
- ลองเมธอด `getItem` และ `setItem` ในสคริป

## 📄 License

MIT

## 👤 Author

Created with ❤️ for Lost & Found lovers

- [development build](https://docs.expo.dev/develop/development-builds/introduction/)
- [Android emulator](https://docs.expo.dev/workflow/android-studio-emulator/)
- [iOS simulator](https://docs.expo.dev/workflow/ios-simulator/)
- [Expo Go](https://expo.dev/go), a limited sandbox for trying out app development with Expo

You can start developing by editing the files inside the **app** directory. This project uses [file-based routing](https://docs.expo.dev/router/introduction).

## Get a fresh project

When you're ready, run:

```bash
npm run reset-project
```

This command will move the starter code to the **app-example** directory and create a blank **app** directory where you can start developing.

## Learn more

To learn more about developing your project with Expo, look at the following resources:

- [Expo documentation](https://docs.expo.dev/): Learn fundamentals, or go into advanced topics with our [guides](https://docs.expo.dev/guides).
- [Learn Expo tutorial](https://docs.expo.dev/tutorial/introduction/): Follow a step-by-step tutorial where you'll create a project that runs on Android, iOS, and the web.

## Join the community

Join our community of developers creating universal apps.

- [Expo on GitHub](https://github.com/expo/expo): View our open source platform and contribute.
- [Discord community](https://chat.expo.dev): Chat with Expo users and ask questions.
