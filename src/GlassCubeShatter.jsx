// import  { useRef } from 'react';
// import { useFrame } from '@react-three/fiber';
// import { RigidBody } from '@react-three/rapier';

// // ۲۷ تکه خرد شده مکعب ۳x۳x۳
// const PIECES = [];
// const step = 0.38;
// for (let x = -1; x <= 1; x++) {
//   for (let y = -1; y <= 1; y++) {
//     for (let z = -1; z <= 1; z++) {
//       PIECES.push({
//         id: `${x}-${y}-${z}`,
//         pos: [x * step, y * step + 1.4, z * step],
//       });
//     }
//   }
// }

// export function GlassCubeShatter({ broken }) {
//   const solidRef = useRef();

//   useFrame((_, delta) => {
//     if (!broken && solidRef.current) {
//       solidRef.current.rotation.y += delta * 0.7;
//       solidRef.current.rotation.x += delta * 0.35;
//     }
//   });

//   // ۱. قبل از برخورد: مکعب شیشه‌ای شفاف واقعی با انکسار نور
//   if (!broken) {
//     return (
//       <mesh ref={solidRef} position={[0, 1.4, 0]}>
//         <boxGeometry args={[1.15, 1.15, 1.15]} />
//         <meshPhysicalMaterial
//           color="#ffffff"
//           transmission={0.98}     // عبور کامل نور مثل کریستال
//           opacity={1}
//           transparent={true}
//           roughness={0.02}        // سطح صیقلی
//           metalness={0.0}
//           ior={1.5}               // ضریب شکست نور شیشه طبیعی
//           thickness={1.2}
//           specularIntensity={1}
//           specularColor="#ffffff"
//           clearcoat={1}
//           clearcoatRoughness={0.05}
//         />
//       </mesh>
//     );
//   }

//   // ۲. بعد از برخورد: تکه‌های خرد شده شیشه‌ای
//   return (
//     <group>
//       {PIECES.map((p) => (
//         <RigidBody
//           key={p.id}
//           position={p.pos}
//           colliders="cuboid"
//           mass={0.3}
//           restitution={0.2}
//           friction={0.8}
//           linearDamping={0.1}
//         >
//           <mesh castShadow receiveShadow>
//             <boxGeometry args={[0.34, 0.34, 0.34]} />
//             <meshPhysicalMaterial
//               color="#e0f2fe"
//               transmission={0.95}
//               opacity={1}
//               transparent={true}
//               roughness={0.05}
//               ior={1.5}
//               thickness={0.8}
//               clearcoat={1}
//             />
//           </mesh>
//         </RigidBody>
//       ))}
//     </group>
//   );
// }
import  { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { RigidBody } from '@react-three/rapier';

// ۲۷ تکه خرد شده مکعب با ابعاد متناسب
const PIECES = [];
const step = 0.38;
for (let x = -1; x <= 1; x++) {
  for (let y = -1; y <= 1; y++) {
    for (let z = -1; z <= 1; z++) {
      PIECES.push({
        id: `${x}-${y}-${z}`,
        pos: [x * step, y * step + 1.4, z * step],
      });
    }
  }
}

export function GlassCubeShatter({ broken }) {
  const solidRef = useRef();

  useFrame((_, delta) => {
    if (!broken && solidRef.current) {
      // چرخش نرم و روان سینمایی
      solidRef.current.rotation.y += delta * 0.5;
      solidRef.current.rotation.x += delta * 0.25;
    }
  });

  // ۱. قبل از برخورد: کریستال شیشه‌ای لوکس و فوق‌العاده واقعی
  if (!broken) {
    return (
      <mesh ref={solidRef} position={[0, 1.4, 0]}>
        {/* ابعاد مکعب با سگمنت‌های دقیق برای انکسار روان نور */}
        <boxGeometry args={[1.15, 1.15, 1.15, 4, 4, 4]} />
        <meshPhysicalMaterial
          color="#ffffff"
          transmission={1}                // شفافیت مطلق شیشه‌ای
          opacity={1}
          transparent={true}
          roughness={0.03}               // پولیش خورده و صیقلی
          metalness={0.0}
          ior={1.54}                     // ضریب شکست نور کریستال کراون (Crown Glass)
          thickness={1.1}                // ضخامت عمق نور
          specularIntensity={1.2}        // هایلایت درخشان
          specularColor="#ffffff"
          attenuationColor="#c7f9cc"     // ته‌رنگ سبز-آبی کریستالی بسیار لطیف در هسته شیشه
          attenuationDistance={1.4}      // محو شدن تدریجی نور در حجم
          dispersion={0.06}              // پاشش رنگین‌کمانی واقعی نور در لبه‌ها
          clearcoat={1.0}                // لایه واکس براق کریستال
          clearcoatRoughness={0.02}
        />
      </mesh>
    );
  }

  // ۲. بعد از برخورد: خرده‌شیشه‌های تیز کریستالی
  return (
    <group>
      {PIECES.map((p) => (
        <RigidBody
          key={p.id}
          position={p.pos}
          colliders="cuboid"
          mass={0.35}
          restitution={0.25}
          friction={0.7}
          linearDamping={0.15}
        >
          <mesh castShadow receiveShadow>
            <boxGeometry args={[0.34, 0.34, 0.34]} />
            <meshPhysicalMaterial
              color="#ffffff"
              transmission={0.97}
              opacity={1}
              transparent={true}
              roughness={0.06}
              ior={1.52}
              thickness={0.6}
              attenuationColor="#dbeafe"
              attenuationDistance={0.8}
              clearcoat={1}
            />
          </mesh>
        </RigidBody>
      ))}
    </group>
  );
}
