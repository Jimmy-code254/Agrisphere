import { Plane, Battery, Wifi, Activity, Target, Camera } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/src/components/ui/Card";
import { Button } from "@/src/components/ui/Button";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Box, Cylinder, Grid } from "@react-three/drei";
import { useRef, useMemo } from "react";
import * as THREE from 'three';
import { useSettings } from "../contexts/SettingsContext";

function DroneModel() {
  const group = useRef<THREE.Group>(null);
  const rotors = useRef<THREE.Mesh[]>([]);

  useFrame((state) => {
    if (group.current) {
      // Hovering effect
      group.current.position.y = Math.sin(state.clock.elapsedTime * 2) * 0.2 + 0.5;
      // Slight tilting
      group.current.rotation.z = Math.sin(state.clock.elapsedTime * 1.5) * 0.05;
      group.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.1;
      group.current.rotation.x = Math.cos(state.clock.elapsedTime * 1.2) * 0.05;
    }
    // Spin rotors
    rotors.current.forEach((rotor, i) => {
      if (rotor) {
        // opposite arms spin in opposite directions
        const dir = (i === 0 || i === 3) ? 1 : -1;
        rotor.rotation.y += 0.3 * dir;
      }
    });
  });

  const bodyMaterial = new THREE.MeshStandardMaterial({ color: '#1e293b', metalness: 0.8, roughness: 0.2 });
  const armMaterial = new THREE.MeshStandardMaterial({ color: '#334155', metalness: 0.5, roughness: 0.5 });
  const rotorMaterial = new THREE.MeshStandardMaterial({ color: '#0f172a', transparent: true, opacity: 0.7 });
  const glowMaterial = new THREE.MeshBasicMaterial({ color: '#10b981' });

  return (
    <group ref={group} scale={1.5}>
      <Box args={[1, 0.4, 1]} material={bodyMaterial} castShadow />
      <Cylinder args={[0.3, 0.4, 0.3, 16]} position={[0, 0.3, 0]} material={bodyMaterial} castShadow />
      <Box args={[0.2, 0.2, 0.1]} position={[0, 0, 0.55]} material={glowMaterial} />
      
      {[
        [-0.8, -0.8], [0.8, 0.8], [-0.8, 0.8], [0.8, -0.8]
      ].map(([x, z], index) => (
        <group key={index}>
          <Cylinder args={[0.05, 0.05, 1.2, 8]} position={[x/2, 0, z/2]} rotation={[Math.PI / 2, 0, Math.atan2(x, z)]} material={armMaterial} castShadow />
          <Cylinder args={[0.15, 0.15, 0.3, 16]} position={[x, 0.1, z]} material={bodyMaterial} castShadow />
          <Box args={[1.2, 0.02, 0.1]} position={[x, 0.26, z]} material={rotorMaterial} ref={(el) => { if(el) rotors.current[index] = el; }} castShadow />
          <Cylinder args={[0.04, 0.04, 0.05, 8]} position={[x, 0.27, z]} material={bodyMaterial} castShadow />
        </group>
      ))}
      
      {/* Downward scanning beam */}
      <mesh position={[0, -2, 0]}>
        <cylinderGeometry args={[0.1, 2, 4, 32, 1, true]} />
        <meshBasicMaterial color="#10b981" transparent opacity={0.15} side={THREE.DoubleSide} blending={THREE.AdditiveBlending} depthWrite={false} />
      </mesh>
    </group>
  );
}

function TerrainMesh() {
  const mesh = useRef<THREE.Mesh>(null);
  const scanLineRef = useRef<THREE.Mesh>(null);
  
  const geometry = useMemo(() => {
    const geo = new THREE.PlaneGeometry(50, 50, 64, 64);
    geo.rotateX(-Math.PI / 2);
    const positions = geo.attributes.position;
    for (let i = 0; i < positions.count; i++) {
       const x = positions.getX(i);
       const z = positions.getZ(i);
       const y = Math.sin(x * 0.2) * Math.cos(z * 0.2) * 2 + Math.sin(x * 0.5 + z * 0.1) * 0.5;
       positions.setY(i, y - 5);
    }
    geo.computeVertexNormals();
    return geo;
  }, []);

  useFrame((state) => {
    if (scanLineRef.current) {
        scanLineRef.current.position.z = Math.sin(state.clock.elapsedTime * 0.5) * 20;
    }
  });

  return (
    <group>
      <mesh geometry={geometry} ref={mesh} receiveShadow>
        <meshStandardMaterial 
          color="#064e3b" 
          wireframe={false} 
          roughness={0.8}
          metalness={0.1}
        />
        {/* Wireframe overlay for tech look */}
        <meshBasicMaterial 
          color="#10b981" 
          wireframe={true} 
          transparent 
          opacity={0.1} 
        />
      </mesh>
      
      <mesh ref={scanLineRef} position={[0, -4.9, 0]}>
        <boxGeometry args={[50, 0.1, 0.2]} />
        <meshBasicMaterial color="#10b981" transparent opacity={0.6} blending={THREE.AdditiveBlending} />
      </mesh>
    </group>
  );
}

function DroneCanvas() {
  return (
    <div className="absolute inset-0 z-10 pointer-events-auto">
      <Canvas camera={{ position: [8, 6, 12], fov: 45 }} shadows>
        <color attach="background" args={['#0f172a']} />
        <fog attach="fog" args={['#0f172a', 10, 40]} />
        <ambientLight intensity={0.4} />
        <directionalLight 
          position={[10, 15, 10]} 
          intensity={1.5} 
          color="#a7f3d0" 
          castShadow 
          shadow-mapSize={[1024, 1024]}
        />
        <spotLight 
          position={[0, 5, 0]} 
          angle={0.8} 
          penumbra={1} 
          intensity={2} 
          color="#10b981" 
        />
        <DroneModel />
        <TerrainMesh />
        <Grid fadeDistance={40} sectionColor="#10b981" cellColor="#059669" position={[0, -4.99, 0]} infiniteGrid />
        <OrbitControls enableZoom={true} maxDistance={20} minDistance={5} maxPolarAngle={Math.PI / 2 - 0.1} autoRotate autoRotateSpeed={0.3} />
      </Canvas>
    </div>
  );
}

export default function DroneOperations() {
  const { t } = useSettings();
  
  return (
    <div className="h-[calc(100vh-8rem)] flex flex-col gap-6">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">{t("drone.title" as any)}</h1>
          <p className="text-slate-500 mt-1">{t("drone.subtitle" as any)}</p>
        </div>
        <Button className="bg-slate-900 dark:bg-emerald-600 hover:bg-slate-800 dark:hover:bg-emerald-700">
          <Plane className="h-4 w-4 mr-2" />
          Deploy Drone
        </Button>
      </div>

      <div className="grid lg:grid-cols-3 gap-6 flex-1 min-h-0">
        <Card className="lg:col-span-2 flex flex-col border-slate-200 dark:border-slate-800 overflow-hidden relative bg-slate-900">
          <CardHeader className="bg-slate-900/80 backdrop-blur-md absolute top-0 inset-x-0 z-10 border-b border-white/10 shrink-0">
            <div className="flex justify-between items-center text-white">
              <div className="flex items-center gap-2">
                 <div className="h-2 w-2 rounded-full bg-red-500 animate-pulse"></div>
                 <h2 className="font-semibold tracking-wide">LIVE CAM: AERO-X1</h2>
              </div>
              <div className="flex gap-4">
                 <div className="flex items-center gap-1.5 text-xs font-medium text-emerald-400">
                    <Battery className="h-4 w-4" /> 78%
                 </div>
                 <div className="flex items-center gap-1.5 text-xs font-medium text-blue-400">
                    <Wifi className="h-4 w-4" /> 98ms
                 </div>
                 <div className="flex items-center gap-1.5 text-xs font-medium text-slate-300">
                    <Activity className="h-4 w-4" /> ALT: 120m
                 </div>
              </div>
            </div>
          </CardHeader>
          <div className="flex-1 relative bg-slate-900 overflow-hidden flex items-center justify-center">
             {/* Realistic looping drone surveillance video overlay / 3D Asset Placeholder */}
             <div className="absolute inset-0 z-0">
               <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(16,185,129,0.1)_0%,rgba(15,23,42,1)_100%)]"></div>
               <DroneCanvas />
               
               {/* 3D Wireframe Terrain Mockup Layer */}
               <svg className="absolute w-[200%] h-[200%] top-[-50%] left-[-50%] opacity-30 animate-[spin_30s_linear_infinite] pointer-events-none" viewBox="0 0 100 100" preserveAspectRatio="none">
                 <defs>
                   <radialGradient id="radar" cx="50%" cy="50%" r="50%">
                     <stop offset="80%" stopColor="transparent" />
                     <stop offset="95%" stopColor="#10b981" stopOpacity="0.5" />
                     <stop offset="100%" stopColor="#10b981" />
                   </radialGradient>
                 </defs>
                 <circle cx="50" cy="50" r="40" stroke="#10b981" strokeWidth="0.2" fill="none" opacity="0.5" />
                 <circle cx="50" cy="50" r="30" stroke="#10b981" strokeWidth="0.2" fill="none" opacity="0.4" />
                 <circle cx="50" cy="50" r="20" stroke="#10b981" strokeWidth="0.2" fill="none" opacity="0.3" />
                 <path d="M50 10 L50 90 M10 50 L90 50" stroke="#10b981" strokeWidth="0.2" opacity="0.6"/>
                 <circle cx="50" cy="50" r="45" fill="url(#radar)" className="animate-[spin_3s_linear_infinite]" style={{ transformOrigin: '50% 50%' }} />
               </svg>
             </div>
             
             {/* Reticle UI */}
             <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-20">
                <div className="w-64 h-64 border border-emerald-500/30 relative shadow-[0_0_30px_rgba(16,185,129,0.2)_inset]">
                   <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-emerald-500 rounded-tl-lg"></div>
                   <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-emerald-500 rounded-tr-lg"></div>
                   <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-emerald-500 rounded-bl-lg"></div>
                   <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-emerald-500 rounded-br-lg"></div>
                   <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 bg-red-500 rounded-full shadow-[0_0_10px_rgba(239,68,68,1)] animate-pulse"></div>
                   {/* Targeting data */}
                   <div className="absolute -top-6 left-0 text-[10px] text-emerald-400 font-mono">TARGET_ACQUIRED://SECTOR_7G</div>
                   <div className="absolute -bottom-6 right-0 text-[10px] text-emerald-400 font-mono">NDVI_INDEX://0.84_HEALTHY</div>
                </div>
             </div>
          </div>
          <div className="absolute bottom-0 inset-x-0 p-4 bg-gradient-to-t from-slate-950 to-transparent flex justify-center gap-4 z-20">
             <Button variant="secondary" className="bg-white/10 hover:bg-white/20 text-white backdrop-blur border-white/10"><Camera className="h-4 w-4 mr-2" /> Snapshot</Button>
             <Button variant="secondary" className="bg-white/10 hover:bg-white/20 text-white backdrop-blur border-white/10"><Target className="h-4 w-4 mr-2" /> Thermal Scan</Button>
          </div>
        </Card>

        <div className="space-y-6 overflow-y-auto pr-2">
          <Card>
            <CardHeader>
              <CardTitle>Active Fleet</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
               <div className="p-3 border border-emerald-500/30 bg-emerald-50/50 dark:bg-emerald-900/20 rounded-lg flex items-center justify-between">
                  <div>
                    <h4 className="font-semibold text-slate-900 dark:text-slate-100 text-sm">AERO-X1</h4>
                    <p className="text-xs text-emerald-600 dark:text-emerald-400 font-medium">In Flight • Scanning Sector A</p>
                  </div>
                  <div className="text-right">
                     <p className="text-xs text-slate-500 dark:text-slate-400">ETA Return</p>
                     <p className="text-sm font-bold text-slate-900 dark:text-slate-100">14:20</p>
                  </div>
               </div>
               <div className="p-3 border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 rounded-lg flex items-center justify-between opacity-70">
                  <div>
                    <h4 className="font-semibold text-slate-900 dark:text-slate-100 text-sm">PEST-B2</h4>
                    <p className="text-xs text-slate-500 font-medium">Docked • Charging (100%)</p>
                  </div>
                  <div className="text-right">
                     <Button variant="outline" size="sm" className="h-7 text-xs">Deploy</Button>
                  </div>
               </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Mission Logs</CardTitle>
            </CardHeader>
            <CardContent>
               <div className="space-y-4 relative before:absolute before:inset-y-0 before:left-[11px] before:w-px before:bg-slate-200 dark:before:bg-slate-800">
                  {[
                    { title: "NDVI Scan Complete", desc: "Found 2 anomaly spots in Sector B.", time: "10:30 AM", type: "success" },
                    { title: "Boundary Check", desc: "Perimeter verified. No breaches.", time: "08:15 AM", type: "info" },
                    { title: "Bird Dispersal", desc: "Automated sonic pattern executed.", time: "06:00 AM", type: "info" }
                  ].map((log, i) => (
                     <div key={i} className="pl-8 relative">
                        <div className={`absolute left-0 w-6 h-6 rounded-full border-2 border-white dark:border-slate-900 flex items-center justify-center top-0 ${log.type === 'success' ? 'bg-emerald-500' : 'bg-blue-500'}`}>
                           <div className="w-2 h-2 bg-white rounded-full"></div>
                        </div>
                        <h5 className="font-semibold text-sm text-slate-900 dark:text-slate-100">{log.title}</h5>
                        <p className="text-xs text-slate-500 dark:text-slate-400">{log.desc}</p>
                        <span className="text-[10px] text-slate-400 mt-1 block">{log.time}</span>
                     </div>
                  ))}
               </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
