export default function VideoPage() {
  return (
    <div style={{ padding: '20px', maxWidth: '900px', margin: '0 auto', fontFamily: 'sans-serif' }}>
      <h1 style={{ textAlign: 'center', marginBottom: '20px' }}>
        الموارد المائية فى بلدي - الصف الخامس الابتدائي
      </h1>
      
      <div style={{ 
        position: 'relative', 
        paddingBottom: '56.25%', 
        height: 0, 
        overflow: 'hidden', 
        borderRadius: '12px',
        boxShadow: '0 4px 15px rgba(0,0,0,0.1)'
      }}>
        <iframe
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            border: 'none'
          }}
          src="https://www.youtube.com/embed/dZSdlCA6Zrc"
          title="الموارد المائية فى بلدي"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        ></iframe>
      </div>

      <div style={{ marginTop: '20px', textAlign: 'right', direction: 'rtl' }}>
        <h3>عن هذا الفيديو:</h3>
        <p>شرح تفصيلي لدرس الموارد المائية (الوحدة الثانية) لمستر عطا زكي شحتو.</p>
      </div>
    </div>
  );
}