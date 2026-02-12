import React from 'react';
import { Layout } from './components/Layout';
import { Converter } from './components/Converter';

const App: React.FC = () => {
  return (
    <Layout>
      <div className="w-full max-w-4xl mx-auto px-4 py-8">
        <div className="text-center mb-10">
          <h1 className="text-3xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600 mb-4 tracking-tight leading-tight">
            ลืมเปลี่ยนภาษา? แก้ให้ถูกต้องได้ทันที!
          </h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto font-light">
            ไม่ต้องลบแล้วพิมพ์ใหม่ แปลงข้อความต่างดาว ให้เป็นภาษาคนที่อ่านรู้เรื่องได้ในคลิกเดียว
          </p>
        </div>
        
        <Converter />
        
      </div>
    </Layout>
  );
};

export default App;