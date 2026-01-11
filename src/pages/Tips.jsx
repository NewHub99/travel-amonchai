import React from "react";
import MainLayout from "../templates/MainLayout";

const Tips = () => {
  return (
    <MainLayout>
      <div className="container mx-auto px-4 py-12 max-w-4xl">
        {/* Header Section */}
        <header className="text-center mb-10">
          <h1 className="text-3xl md:text-4xl font-bold text-sky-700 mb-4 leading-tight">
            ศิลปะแห่งการเดินทาง: เคล็ดลับการท่องเที่ยวแบบ "ไร้รอยต่อ" ในยุคดิจิทัล
          </h1>
          <div className="w-24 h-1 bg-yellow-400 mx-auto mb-6"></div>
          <p className="text-lg text-gray-600 italic">
            "เปลี่ยนความกังวลให้กลายเป็นความทรงจำที่สมบูรณ์แบบ"
          </p>
        </header>

        <hr className="border-sky-100 mb-10" />

        {/* Content Section */}
        <article className="prose prose-sky lg:prose-xl mx-auto text-gray-700">
          <p className="mb-8 leading-relaxed">
            การเดินทางท่องเที่ยวไม่ใช่เพียงการย้ายร่างกายจากจุดหนึ่งไปยังอีกจุดหนึ่ง แต่คือการสะสมประสบการณ์ที่ราบรื่นและมีความสุขที่สุด 
            หลายครั้งที่ความตื่นเต้นกลับถูกแทนที่ด้วยความกังวลใจจากปัญหาหน้างาน เคล็ดลับสำคัญที่จะเปลี่ยนการเดินทางของคุณคือ 
            <strong className="text-sky-600"> "การเตรียมตัวเชิงลึกที่ยืดหยุ่นได้"</strong> โดยมีหัวใจหลัก 3 ประการดังนี้:
          </p>

          <div className="grid gap-8 mb-12">
            {/* Point 1 */}
            <section className="bg-sky-50 p-6 rounded-2xl border-l-4 border-sky-400">
              <h2 className="text-xl font-bold text-sky-800 mb-3">1. การจัดการเอกสารและระบบสำรองแบบ 3 ชั้น</h2>
              <p className="mb-4">ในยุคที่ทุกอย่างอยู่ในสมาร์ทโฟน ความเสี่ยงที่ใหญ่ที่สุดคือแบตเตอรี่หมดหรือโทรศัพท์หาย:</p>
              <ul className="list-disc ml-6 space-y-2">
                <li><strong>ดิจิทัลออฟไลน์:</strong> บันทึกใบจองที่พักและแผนที่ลงใน Google Drive ที่เข้าถึงแบบ Offline ได้</li>
                <li><strong>คลาวด์สำรอง:</strong> ถ่ายรูปพาสปอร์ตและวีซ่าส่งเข้าอีเมลตัวเองไว้เสมอ</li>
                <li><strong>สำเนากระดาษ:</strong> พิมพ์ใบจองที่พักฉบับภาษาท้องถิ่นพกไว้ในกระเป๋าเดินทาง</li>
              </ul>
            </section>

            {/* Point 2 */}
            <section className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
              <h2 className="text-xl font-bold text-sky-800 mb-3">2. กลยุทธ์การจัดกระเป๋า "Minimalist but Essential"</h2>
              <p className="italic text-gray-500 mb-4">"นำไปแค่ครึ่งเดียวของที่คิดว่าจะใช้ แต่เตรียมเงินไปสองเท่าของที่วางแผนไว้"</p>
              <ul className="list-disc ml-6 space-y-2">
                <li><strong>เสื้อผ้าแบบ Layering:</strong> เลือกเสื้อผ้าที่บางแต่รักษาอุณหภูมิได้ดี (เช่น Heattech) ช่วยประหยัดพื้นที่กระเป๋า</li>
                <li><strong>ชุดปฐมพยาบาลส่วนตัว:</strong> พกยาแก้แพ้ ยาลดกรด และยาแก้ปวดติดตัวไว้เสมอ เพราะชื่อยาในต่างประเทศอาจต่างกัน</li>
              </ul>
            </section>

            {/* Point 3 */}
            <section className="bg-sky-50 p-6 rounded-2xl border-l-4 border-sky-400">
              <h2 className="text-xl font-bold text-sky-800 mb-3">3. การเข้าถึงวัฒนธรรมท้องถิ่นด้วย "กฎ 3 บล็อก"</h2>
              <p>
                หากคุณต้องการสัมผัสรสชาติอาหารที่แท้จริง ให้ลองเดินออกไป <span className="font-bold text-sky-600">3 บล็อก</span> จากแหล่งท่องเที่ยวชื่อดัง 
                ร้านอาหารในย่านที่พักอาศัยมักมีคุณภาพดีกว่าและสะท้อนวิถีชีวิตดั้งเดิม นอกจากนี้ การเรียนรู้คำทักทายง่ายๆ อย่าง "สวัสดี" และ "ขอบคุณ" 
                จะช่วยเปิดประตูมิตรภาพได้อย่างน่าประหลาดใจ
              </p>
            </section>
          </div>

          {/* Image Section */}
          <div className="mt-10 overflow-hidden rounded-3xl shadow-2xl">
            <img 
              src="/CR.jpg" 
              alt="Travel Tips" 
              className="w-full h-auto object-cover transform hover:scale-105 transition duration-500" 
            />
            <p className="text-sm text-center py-3 bg-gray-50 text-gray-400">ภาพประกอบ: บรรยากาศการเดินทางที่แสนพิเศษ</p>
          </div>
        </article>
      </div>
    </MainLayout>
  );
};

export default Tips;