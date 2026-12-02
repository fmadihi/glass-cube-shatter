// import  { useState, Suspense } from 'react';
// import { Canvas } from '@react-three/fiber';
// import { Physics, RigidBody } from '@react-three/rapier';
// import { OrbitControls, Environment, ContactShadows } from '@react-three/drei';
// import { GlassCubeShatter } from './GlassCubeShatter';
// import { MetalBall } from './MetalBall';
// import { RotateCcw, Play } from 'lucide-react';

// export default function Scene() {
//   const [launched, setLaunched] = useState(false);
//   const [broken, setBroken] = useState(false);
//   const [keyId, setKeyId] = useState(0);

//   const handleLaunch = () => {
//     if (launched) return;
//     setLaunched(true);

//     setTimeout(() => {
//       setBroken(true);
//     }, 280);
//   };

//   const handleReset = () => {
//     setLaunched(false);
//     setBroken(false);
//     setKeyId((prev) => prev + 1);
//   };

//   return (
//     <div style={{ width: '100vw', height: '100vh', position: 'relative' }}>
//       <div className="ui-overlay">
//         <span style={{ fontSize: '13px', fontWeight: 600 }}>
//           استودیو فیزیک برخورد و شکستن شیشه
//         </span>
//         <button className="ui-btn" onClick={handleLaunch} disabled={launched}>
//           <Play size={15} /> شلیک توپ فلزی
//         </button>
//         <button
//           className="ui-btn"
//           style={{ background: 'rgba(255, 255, 255, 0.15)' }}
//           onClick={handleReset}
//         >
//           <RotateCcw size={15} /> ریست صحنه
//         </button>
//       </div>

//       <Canvas
//         key={keyId}
//         shadows
//         camera={{ position: [0, 3, 8.5], fov: 45 }}
//       >
//         {/* رنگ پس‌زمینه ملایم و جذاب */}
//         <color attach="background" args={['#0b1626']} />

//         {/* محیط استودیویی برای انعکاس‌های زیبای کریستال شیشه و توپ فلزی */}
//         <Environment preset="city" environmentIntensity={0.8} />

//         {/* نورپردازی ملایم صحنه */}
//         <ambientLight intensity={0.7} />
//         <directionalLight position={[6, 10, 6]} intensity={1.8} castShadow />
//         <pointLight position={[-5, 3, 2]} intensity={1.5} color="#38bdf8" />
//         <pointLight position={[5, 1, 2]} intensity={1.2} color="#a5b4fc" />

//         <Suspense fallback={null}>
//           <Physics gravity={[0, -14, 0]}>
//             <GlassCubeShatter broken={broken} />
//             <MetalBall launched={launched} />

//             {/* صفحه میز با رنگ مناسب و دریافت‌کننده سایه */}
//             <RigidBody type="fixed" position={[0, -1, 0]}>
//               <mesh receiveShadow>
//                 <boxGeometry args={[8, 0.3, 8]} />
//                 <meshStandardMaterial color="#1e293b" roughness={0.4} metalness={0.1} />
//               </mesh>
//             </RigidBody>

//             {/* کف استودیو */}
//             <RigidBody type="fixed" position={[0, -3, 0]}>
//               <mesh receiveShadow>
//                 <planeGeometry args={[60, 60]} />
//                 <meshStandardMaterial color="#070e17" roughness={0.9} />
//               </mesh>
//             </RigidBody>
//           </Physics>
//         </Suspense>

//         {/* سایه بسیار ملایم و محو روی سطح میز */}
//         <ContactShadows
//           position={[0, -0.84, 0]}
//           opacity={0.35}
//           scale={7}
//           blur={2.5}
//           far={3}
//         />
//         <OrbitControls enablePan={false} maxPolarAngle={Math.PI / 2.2} minDistance={4} maxDistance={15} />
//       </Canvas>
//     </div>
//   );
// }
import  { useState, Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { Physics, RigidBody } from '@react-three/rapier';
import { OrbitControls, Environment, ContactShadows } from '@react-three/drei';
import { GlassCubeShatter } from './GlassCubeShatter';
import { MetalBall } from './MetalBall';
import { RotateCcw, Play } from 'lucide-react';

export default function Scene() {
  const [launched, setLaunched] = useState(false);
  const [broken, setBroken] = useState(false);
  const [keyId, setKeyId] = useState(0);

  const handleLaunch = () => {
    if (launched) return;
    setLaunched(true);

    setTimeout(() => {
      setBroken(true);
    }, 280);
  };

  const handleReset = () => {
    setLaunched(false);
    setBroken(false);
    setKeyId((prev) => prev + 1);
  };

  return (
    <div style={{ width: '100vw', height: '100vh', position: 'relative' }}>
      <div className="ui-overlay">
        <span style={{ fontSize: '13px', fontWeight: 600 }}>
          استودیو فیزیک برخورد و شکستن شیشه
        </span>
        <button className="ui-btn" onClick={handleLaunch} disabled={launched}>
          <Play size={15} /> شلیک توپ فلزی
        </button>
        <button
          className="ui-btn"
          style={{ background: 'rgba(255, 255, 255, 0.15)' }}
          onClick={handleReset}
        >
          <RotateCcw size={15} /> ریست صحنه
        </button>
      </div>

      <Canvas
        key={keyId}
        shadows
        camera={{ position: [0, 2.8, 8], fov: 42 }}
        gl={{
          antialias: true,
          toneMappingExposure: 1.1, // کنتراست شفاف و تمیز
        }}
      >
        {/* گرادینت پس‌زمینه عمیق نیلگون استودیو */}
        <color attach="background" args={['#07111e']} />

        {/* بازتاب حرفه‌ای استودیو عکاسی صنعتی برای رفلکس‌های دقیق روی وجوه شیشه */}
        <Environment preset="studio" environmentIntensity={1.2} />

        {/* نورهای متمرکز استودیویی */}
        <ambientLight intensity={0.4} />
        
        {/* نور اصلی اسپات‌لایت با زاویه تیز برای درخشش لبه‌های مکعب */}
        <directionalLight 
          position={[6, 9, 5]} 
          intensity={2.8} 
          castShadow 
          shadow-mapSize={[2048, 2048]}
        />
        
        {/* نور پس‌زمینه (Rim Light) آبی فیروزه‌ای برای کادربندی لبه‌های شیشه */}
        <pointLight position={[-6, 4, -3]} intensity={3.2} color="#38bdf8" />
        <pointLight position={[6, -1, 3]} intensity={1.8} color="#818cf8" />
        <pointLight position={[0, 6, 2]} intensity={1.5} color="#ffffff" />

        <Suspense fallback={null}>
          <Physics gravity={[0, -14, 0]}>
            <GlassCubeShatter broken={broken} />
            <MetalBall launched={launched} />

            {/* صفحه میز با بافت نیمه‌مات شبیه گرانیت مشکی عکاسی */}
            <RigidBody type="fixed" position={[0, -1, 0]}>
              <mesh receiveShadow>
                <boxGeometry args={[8.5, 0.3, 8.5]} />
                <meshStandardMaterial 
                  color="#0f172a" 
                  roughness={0.2} 
                  metalness={0.5} 
                />
              </mesh>
            </RigidBody>

            {/* کف استودیو */}
            <RigidBody type="fixed" position={[0, -3, 0]}>
              <mesh receiveShadow>
                <planeGeometry args={[60, 60]} />
                <meshStandardMaterial color="#030712" roughness={0.9} />
              </mesh>
            </RigidBody>
          </Physics>
        </Suspense>

        {/* سایه بسیار ملایم و نرم شیشه و توپ روی میز */}
        <ContactShadows
          position={[0, -0.84, 0]}
          opacity={0.4}
          scale={8}
          blur={2.8}
          far={3.5}
        />
        <OrbitControls 
          enablePan={false} 
          maxPolarAngle={Math.PI / 2.15} 
          minDistance={4} 
          maxDistance={14} 
        />
      </Canvas>
    </div>
  );
}
