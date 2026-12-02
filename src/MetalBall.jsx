// import  { useRef } from 'react';
// import { useFrame } from '@react-three/fiber';
// import { RigidBody } from '@react-three/rapier';

// export function MetalBall({ launched }) {
//   const ballBody = useRef();
//   const fired = useRef(false);

//   useFrame(() => {
//     if (launched && !fired.current && ballBody.current) {
//       fired.current = true;
//       ballBody.current.wakeUp();
//       ballBody.current.setLinvel({ x: 0, y: 0.2, z: -17 }, true);
//       ballBody.current.setAngvel({ x: 10, y: 0, z: 0 }, true);
//     }
//   });

//   return (
//     <RigidBody
//       ref={ballBody}
//       position={[0, 1.35, 5.5]}
//       colliders="ball"
//       mass={8}
//       restitution={0.2}
//       friction={0.4}
//       gravityScale={launched ? 1 : 0}
//     >
//       <mesh castShadow receiveShadow>
//         <sphereGeometry args={[0.5, 32, 32]} />
//         <meshStandardMaterial
//           color="#f1f5f9"
//           metalness={0.98}
//           roughness={0.08}
//           envMapIntensity={2}
//         />
//       </mesh>
//     </RigidBody>
//   );
// }
import  { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { RigidBody } from '@react-three/rapier';

export function MetalBall({ launched }) {
  const ballBody = useRef();
  const fired = useRef(false);

  useFrame(() => {
    if (launched && !fired.current && ballBody.current) {
      fired.current = true;
      ballBody.current.wakeUp();
      ballBody.current.setLinvel({ x: 0, y: 0.1, z: -17 }, true);
      ballBody.current.setAngvel({ x: 12, y: 0, z: 0 }, true);
    }
  });

  return (
    <RigidBody
      ref={ballBody}
      position={[0, 1.35, 5.5]}
      colliders="ball"
      mass={9}
      restitution={0.2}
      friction={0.4}
      gravityScale={launched ? 1 : 0}
    >
      <mesh castShadow receiveShadow>
        <sphereGeometry args={[0.5, 64, 64]} />
        <meshStandardMaterial
          color="#f8fafc"
          metalness={0.99}          // فلز کروم خالص
          roughness={0.03}          // آینه‌ای مطلق
          envMapIntensity={2.2}     // بازتاب قوی محیط استودیو
        />
      </mesh>
    </RigidBody>
  );
}
