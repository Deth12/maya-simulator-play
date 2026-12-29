import{a as Si,s as xi}from"./sceneMenu-C-Ljvw7A.js";import{M as re,O as yi,B as ii,F as Ot,S as Xe,U as qe,V as ct,W as At,H as kt,N as Ie,C as gi,a as Te,D as ai,R as ft,b as Tt,c as wi,A as mt,Z as vt,d as Xt,e as qt,f as Pi,g as dt,h as Ti,i as Ci,j as _i,k as Zt,l as Ri,m as Di,n as Ei,o as Ai,p as ki,L as Ni,q as Ii,r as Li,s as zi,t as Oi,u as si,v as Ui,w as oi,x as ot,y as be,z as Fi,P as ni,I as Vi,E as Bi,G as Gi,J as ji,K as Wi,Q as Yt,T as me,X as Ze,Y as Ut,_ as Xi,$ as qi,a0 as $t,a1 as ri,a2 as Zi,a3 as Yi,a4 as Ct,a5 as Ee,a6 as $i,a7 as Hi,a8 as Qi,a9 as Ki,aa as Vt,ab as Ji,ac as li,ad as ea,ae as _t,af as ta,ag as Fe,ah as ia,ai as aa,aj as Ht,ak as sa,al as Mt,am as at,an as ci,ao as oa,ap as na,aq as ra,ar as la,as as ca,at as fa,au as da,av as ha,aw as Ft,ax as ua,ay as pa,az as ma,aA as va,aB as Ma,aC as ba,aD as Sa,aE as xa,aF as ya,aG as ga,aH as wa,aI as Pa,aJ as Ta,aK as fi,aL as Ca,aM as di,aN as Qt,aO as _a,aP as Ra,aQ as Da,aR as Ea,aS as Aa,aT as ka}from"./tooltipGallery-B9F9o1y1.js";import{k as Na,c as Ia,l as La,a as za,s as hi}from"./staticShadows-BeBoKEVK.js";import{c as Oa}from"./flatOwner-D3l5Qaux.js";import{i as Kt,b as Ua}from"./index-EZE17fDX.js";const Rt={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class et{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Fa=new yi(-1,1,1,-1,0,1);class Va extends ii{constructor(){super(),this.setAttribute("position",new Ot([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ot([0,2,0,0,2,0],2))}}const Ba=new Va;class Bt{constructor(t){this._mesh=new re(Ba,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Fa)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class Ga extends et{constructor(t,o="tDiffuse"){super(),this.textureID=o,this.uniforms=null,this.material=null,t instanceof Xe?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=qe.clone(t.uniforms),this.material=new Xe({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new Bt(this.material)}render(t,o,c){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=c.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(o),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Jt extends et{constructor(t,o){super(),this.scene=t,this.camera=o,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,o,c){const u=t.getContext(),f=t.state;f.buffers.color.setMask(!1),f.buffers.depth.setMask(!1),f.buffers.color.setLocked(!0),f.buffers.depth.setLocked(!0);let M,h;this.inverse?(M=0,h=1):(M=1,h=0),f.buffers.stencil.setTest(!0),f.buffers.stencil.setOp(u.REPLACE,u.REPLACE,u.REPLACE),f.buffers.stencil.setFunc(u.ALWAYS,M,4294967295),f.buffers.stencil.setClear(h),f.buffers.stencil.setLocked(!0),t.setRenderTarget(c),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(o),this.clear&&t.clear(),t.render(this.scene,this.camera),f.buffers.color.setLocked(!1),f.buffers.depth.setLocked(!1),f.buffers.color.setMask(!0),f.buffers.depth.setMask(!0),f.buffers.stencil.setLocked(!1),f.buffers.stencil.setFunc(u.EQUAL,1,4294967295),f.buffers.stencil.setOp(u.KEEP,u.KEEP,u.KEEP),f.buffers.stencil.setLocked(!0)}}class ja extends et{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class Wa{constructor(t,o){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),o===void 0){const c=t.getSize(new ct);this._width=c.width,this._height=c.height,o=new At(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:kt}),o.texture.name="EffectComposer.rt1"}else this._width=o.width,this._height=o.height;this.renderTarget1=o,this.renderTarget2=o.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Ga(Rt),this.copyPass.material.blending=Ie,this.clock=new gi}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,o){this.passes.splice(o,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const o=this.passes.indexOf(t);o!==-1&&this.passes.splice(o,1)}isLastEnabledPass(t){for(let o=t+1;o<this.passes.length;o++)if(this.passes[o].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const o=this.renderer.getRenderTarget();let c=!1;for(let u=0,f=this.passes.length;u<f;u++){const M=this.passes[u];if(M.enabled!==!1){if(M.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(u),M.render(this.renderer,this.writeBuffer,this.readBuffer,t,c),M.needsSwap){if(c){const h=this.renderer.getContext(),A=this.renderer.state.buffers.stencil;A.setFunc(h.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),A.setFunc(h.EQUAL,1,4294967295)}this.swapBuffers()}Jt!==void 0&&(M instanceof Jt?c=!0:M instanceof ja&&(c=!1))}}this.renderer.setRenderTarget(o)}reset(t){if(t===void 0){const o=this.renderer.getSize(new ct);this._pixelRatio=this.renderer.getPixelRatio(),this._width=o.width,this._height=o.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,o){this._width=t,this._height=o;const c=this._width*this._pixelRatio,u=this._height*this._pixelRatio;this.renderTarget1.setSize(c,u),this.renderTarget2.setSize(c,u);for(let f=0;f<this.passes.length;f++)this.passes[f].setSize(c,u)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}const bt={defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,DEPTH_SWIZZLING:"x",SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new ct},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new Tt},cameraProjectionMatrixInverse:{value:new Tt},cameraWorldMatrix:{value:new Tt},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new Te(-1,-1,-1)},sceneBoxMax:{value:new Te(1,1,1)}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		varying vec2 vUv;
		uniform highp sampler2D tNormal;
		uniform highp sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform float cameraNear;
		uniform float cameraFar;
		uniform mat4 cameraProjectionMatrix;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform mat4 cameraWorldMatrix;
		uniform float radius;
		uniform float distanceExponent;
		uniform float thickness;
		uniform float distanceFallOff;
		uniform float scale;
		#if SCENE_CLIP_BOX == 1
			uniform vec3 sceneBoxMin;
			uniform vec3 sceneBoxMax;
		#endif

		#include <common>
		#include <packing>

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(vec3(ao), 1.)
		#endif

		vec3 getViewPosition(const in vec2 screenPosition, const in float depth) {
			vec4 clipSpacePosition = vec4(vec3(screenPosition, depth) * 2.0 - 1.0, 1.0);
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {
			return textureLod(tDepth, uv.xy, 0.0).DEPTH_SWIZZLING;
		}

		float fetchDepth(const ivec2 uv) {
			return texelFetch(tDepth, uv.xy, 0).DEPTH_SWIZZLING;
		}

		float getViewZ(const in float depth) {
			#if PERSPECTIVE_CAMERA == 1
				return perspectiveDepthToViewZ(depth, cameraNear, cameraFar);
			#else
				return orthographicDepthToViewZ(depth, cameraNear, cameraFar);
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ? ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz : -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ? ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz : -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
			#if NORMAL_VECTOR_TYPE == 2
				return normalize(textureLod(tNormal, uv, 0.).rgb);
			#elif NORMAL_VECTOR_TYPE == 1
				return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
			#else
				return computeNormalFromDepth(uv);
			#endif
		}

		vec3 getSceneUvAndDepth(vec3 sampleViewPos) {
			vec4 sampleClipPos = cameraProjectionMatrix * vec4(sampleViewPos, 1.);
			vec2 sampleUv = sampleClipPos.xy / sampleClipPos.w * 0.5 + 0.5;
			float sampleSceneDepth = getDepth(sampleUv);
			return vec3(sampleUv, sampleSceneDepth);
		}

		void main() {
			float depth = getDepth(vUv.xy);
			if (depth >= 1.0) {
				discard;
				return;
			}
			vec3 viewPos = getViewPosition(vUv, depth);
			vec3 viewNormal = getViewNormal(vUv);

			float radiusToUse = radius;
			float distanceFalloffToUse = thickness;
			#if SCREEN_SPACE_RADIUS == 1
				float radiusScale = getViewPosition(vec2(0.5 + float(SCREEN_SPACE_RADIUS_SCALE) / resolution.x, 0.0), depth).x;
				radiusToUse *= radiusScale;
				distanceFalloffToUse *= radiusScale;
			#endif

			#if SCENE_CLIP_BOX == 1
				vec3 worldPos = (cameraWorldMatrix * vec4(viewPos, 1.0)).xyz;
				float boxDistance = length(max(vec3(0.0), max(sceneBoxMin - worldPos, worldPos - sceneBoxMax)));
				if (boxDistance > radiusToUse) {
					discard;
					return;
				}
			#endif

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
			vec3 randomVec = noiseTexel.xyz * 2.0 - 1.0;
			vec3 tangent = normalize(vec3(randomVec.xy, 0.));
			vec3 bitangent = vec3(-tangent.y, tangent.x, 0.);
			mat3 kernelMatrix = mat3(tangent, bitangent, vec3(0., 0., 1.));

			const int DIRECTIONS = SAMPLES < 30 ? 3 : 5;
			const int STEPS = (SAMPLES + DIRECTIONS - 1) / DIRECTIONS;
			float ao = 0.0;
			for (int i = 0; i < DIRECTIONS; ++i) {

				float angle = float(i) / float(DIRECTIONS) * PI;
				vec4 sampleDir = vec4(cos(angle), sin(angle), 0., 0.5 + 0.5 * noiseTexel.w);
				sampleDir.xyz = normalize(kernelMatrix * sampleDir.xyz);

				vec3 viewDir = normalize(-viewPos.xyz);
				vec3 sliceBitangent = normalize(cross(sampleDir.xyz, viewDir));
				vec3 sliceTangent = cross(sliceBitangent, viewDir);
				vec3 normalInSlice = normalize(viewNormal - sliceBitangent * dot(viewNormal, sliceBitangent));

				vec3 tangentToNormalInSlice = cross(normalInSlice, sliceBitangent);
				vec2 cosHorizons = vec2(dot(viewDir, tangentToNormalInSlice), dot(viewDir, -tangentToNormalInSlice));

				for (int j = 0; j < STEPS; ++j) {
					vec3 sampleViewOffset = sampleDir.xyz * radiusToUse * sampleDir.w * pow(float(j + 1) / float(STEPS), distanceExponent);

					vec3 sampleSceneUvDepth = getSceneUvAndDepth(viewPos + sampleViewOffset);
					vec3 sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					vec3 viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.x += max(0., (sampleCosHorizon - cosHorizons.x) * mix(1., 2. / float(j + 2), distanceFallOff));
					}

					sampleSceneUvDepth = getSceneUvAndDepth(viewPos - sampleViewOffset);
					sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.y += max(0., (sampleCosHorizon - cosHorizons.y) * mix(1., 2. / float(j + 2), distanceFallOff));
					}
				}

				vec2 sinHorizons = sqrt(1. - cosHorizons * cosHorizons);
				float nx = dot(normalInSlice, sliceTangent);
				float ny = dot(normalInSlice, viewDir);
				float nxb = 1. / 2. * (acos(cosHorizons.y) - acos(cosHorizons.x) + sinHorizons.x * cosHorizons.x - sinHorizons.y * cosHorizons.y);
				float nyb = 1. / 2. * (2. - cosHorizons.x * cosHorizons.x - cosHorizons.y * cosHorizons.y);
				float occlusion = nx * nxb + ny * nyb;
				ao += occlusion;
			}

			ao = clamp(ao / float(DIRECTIONS), 0., 1.);
		#if SCENE_CLIP_BOX == 1
			ao = mix(ao, 1., smoothstep(0., radiusToUse, boxDistance));
		#endif
			ao = pow(ao, scale);

			gl_FragColor = FRAGMENT_OUTPUT;
		}`},St={defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform sampler2D tDepth;
		uniform float cameraNear;
		uniform float cameraFar;
		varying vec2 vUv;

		#include <packing>

		float getLinearDepth( const in vec2 screenPosition ) {
			#if PERSPECTIVE_CAMERA == 1
				float fragCoordZ = texture2D( tDepth, screenPosition ).x;
				float viewZ = perspectiveDepthToViewZ( fragCoordZ, cameraNear, cameraFar );
				return viewZToOrthographicDepth( viewZ, cameraNear, cameraFar );
			#else
				return texture2D( tDepth, screenPosition ).x;
			#endif
		}

		void main() {
			float depth = getLinearDepth( vUv );
			gl_FragColor = vec4( vec3( 1.0 - depth ), 1.0 );

		}`},zt={uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform float intensity;
		uniform sampler2D tDiffuse;
		varying vec2 vUv;

		void main() {
			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = vec4(mix(vec3(1.), texel.rgb, intensity), texel.a);
		}`};function Xa(d=5){const t=Math.floor(d)%2===0?Math.floor(d)+1:Math.floor(d),o=qa(t),c=o.length,u=new Uint8Array(c*4);for(let M=0;M<c;++M){const h=o[M],A=2*Math.PI*h/c,S=new Te(Math.cos(A),Math.sin(A),0).normalize();u[M*4]=(S.x*.5+.5)*255,u[M*4+1]=(S.y*.5+.5)*255,u[M*4+2]=127,u[M*4+3]=255}const f=new ai(u,t,t);return f.wrapS=ft,f.wrapT=ft,f.needsUpdate=!0,f}function qa(d){const t=Math.floor(d)%2===0?Math.floor(d)+1:Math.floor(d),o=t*t,c=Array(o).fill(0);let u=Math.floor(t/2),f=t-1;for(let M=1;M<=o;){if(u===-1&&f===t?(f=t-2,u=0):(f===t&&(f=0),u<0&&(u=t-1)),c[u*t+f]!==0){f-=2,u++;continue}else c[u*t+f]=M++;f++,u--}return c}const xt={defines:{SAMPLES:16,SAMPLE_VECTORS:ui(16,2,1),NORMAL_VECTOR_TYPE:1,DEPTH_VALUE_SOURCE:0},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new ct},cameraProjectionMatrixInverse:{value:new Tt},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`

		varying vec2 vUv;

		uniform sampler2D tDiffuse;
		uniform sampler2D tNormal;
		uniform sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform float lumaPhi;
		uniform float depthPhi;
		uniform float normalPhi;
		uniform float radius;
		uniform int index;

		#include <common>
		#include <packing>

		#ifndef SAMPLE_LUMINANCE
		#define SAMPLE_LUMINANCE dot(vec3(0.2125, 0.7154, 0.0721), a)
		#endif

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(denoised, 1.)
		#endif

		float getLuminance(const in vec3 a) {
			return SAMPLE_LUMINANCE;
		}

		const vec3 poissonDisk[SAMPLES] = SAMPLE_VECTORS;

		vec3 getViewPosition(const in vec2 screenPosition, const in float depth) {
			vec4 clipSpacePosition = vec4(vec3(screenPosition, depth) * 2.0 - 1.0, 1.0);
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {
		#if DEPTH_VALUE_SOURCE == 1
			return textureLod(tDepth, uv.xy, 0.0).a;
		#else
			return textureLod(tDepth, uv.xy, 0.0).r;
		#endif
		}

		float fetchDepth(const ivec2 uv) {
			#if DEPTH_VALUE_SOURCE == 1
				return texelFetch(tDepth, uv.xy, 0).a;
			#else
				return texelFetch(tDepth, uv.xy, 0).r;
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ?  ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz
									: -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ?  ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz
									: -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
		#if NORMAL_VECTOR_TYPE == 2
			return normalize(textureLod(tNormal, uv, 0.).rgb);
		#elif NORMAL_VECTOR_TYPE == 1
			return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
		#else
			return computeNormalFromDepth(uv);
		#endif
		}

		void denoiseSample(in vec3 center, in vec3 viewNormal, in vec3 viewPos, in vec2 sampleUv, inout vec3 denoised, inout float totalWeight) {
			vec4 sampleTexel = textureLod(tDiffuse, sampleUv, 0.0);
			float sampleDepth = getDepth(sampleUv);
			vec3 sampleNormal = getViewNormal(sampleUv);
			vec3 neighborColor = sampleTexel.rgb;
			vec3 viewPosSample = getViewPosition(sampleUv, sampleDepth);

			float normalDiff = dot(viewNormal, sampleNormal);
			float normalSimilarity = pow(max(normalDiff, 0.), normalPhi);
			float lumaDiff = abs(getLuminance(neighborColor) - getLuminance(center));
			float lumaSimilarity = max(1.0 - lumaDiff / lumaPhi, 0.0);
			float depthDiff = abs(dot(viewPos - viewPosSample, viewNormal));
			float depthSimilarity = max(1. - depthDiff / depthPhi, 0.);
			float w = lumaSimilarity * depthSimilarity * normalSimilarity;

			denoised += w * neighborColor;
			totalWeight += w;
		}

		void main() {
			float depth = getDepth(vUv.xy);
			vec3 viewNormal = getViewNormal(vUv);
			if (depth == 1. || dot(viewNormal, viewNormal) == 0.) {
				discard;
				return;
			}
			vec4 texel = textureLod(tDiffuse, vUv, 0.0);
			vec3 center = texel.rgb;
			vec3 viewPos = getViewPosition(vUv, depth);

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
      		vec2 noiseVec = vec2(sin(noiseTexel[index % 4] * 2. * PI), cos(noiseTexel[index % 4] * 2. * PI));
    		mat2 rotationMatrix = mat2(noiseVec.x, -noiseVec.y, noiseVec.x, noiseVec.y);

			float totalWeight = 1.0;
			vec3 denoised = texel.rgb;
			for (int i = 0; i < SAMPLES; i++) {
				vec3 sampleDir = poissonDisk[i];
				vec2 offset = rotationMatrix * (sampleDir.xy * (1. + sampleDir.z * (radius - 1.)) / resolution);
				vec2 sampleUv = vUv + offset;
				denoiseSample(center, viewNormal, viewPos, sampleUv, denoised, totalWeight);
			}

			if (totalWeight > 0.) {
				denoised /= totalWeight;
			}
			gl_FragColor = FRAGMENT_OUTPUT;
		}`};function ui(d,t,o){const c=Za(d,t,o);let u="vec3[SAMPLES](";for(let f=0;f<d;f++){const M=c[f];u+=`vec3(${M.x}, ${M.y}, ${M.z})${f<d-1?",":")"}`}return u}function Za(d,t,o){const c=[];for(let u=0;u<d;u++){const f=2*Math.PI*t*u/d,M=Math.pow(u/(d-1),o);c.push(new Te(Math.cos(f),Math.sin(f),M))}return c}class Ya{constructor(t=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let o=0;o<256;o++)this.p[o]=Math.floor(t.random()*256);this.perm=[];for(let o=0;o<512;o++)this.perm[o]=this.p[o&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(t,o){let c,u,f;const M=.5*(Math.sqrt(3)-1),h=(t+o)*M,A=Math.floor(t+h),S=Math.floor(o+h),_=(3-Math.sqrt(3))/6,Z=(A+S)*_,$=A-Z,z=S-Z,ee=t-$,N=o-z;let G,D;ee>N?(G=1,D=0):(G=0,D=1);const I=ee-G+_,E=N-D+_,k=ee-1+2*_,Y=N-1+2*_,Q=A&255,ae=S&255,de=this.perm[Q+this.perm[ae]]%12,U=this.perm[Q+G+this.perm[ae+D]]%12,j=this.perm[Q+1+this.perm[ae+1]]%12;let H=.5-ee*ee-N*N;H<0?c=0:(H*=H,c=H*H*this._dot(this.grad3[de],ee,N));let V=.5-I*I-E*E;V<0?u=0:(V*=V,u=V*V*this._dot(this.grad3[U],I,E));let J=.5-k*k-Y*Y;return J<0?f=0:(J*=J,f=J*J*this._dot(this.grad3[j],k,Y)),70*(c+u+f)}noise3d(t,o,c){let u,f,M,h;const S=(t+o+c)*.3333333333333333,_=Math.floor(t+S),Z=Math.floor(o+S),$=Math.floor(c+S),z=1/6,ee=(_+Z+$)*z,N=_-ee,G=Z-ee,D=$-ee,I=t-N,E=o-G,k=c-D;let Y,Q,ae,de,U,j;I>=E?E>=k?(Y=1,Q=0,ae=0,de=1,U=1,j=0):I>=k?(Y=1,Q=0,ae=0,de=1,U=0,j=1):(Y=0,Q=0,ae=1,de=1,U=0,j=1):E<k?(Y=0,Q=0,ae=1,de=0,U=1,j=1):I<k?(Y=0,Q=1,ae=0,de=0,U=1,j=1):(Y=0,Q=1,ae=0,de=1,U=1,j=0);const H=I-Y+z,V=E-Q+z,J=k-ae+z,se=I-de+2*z,Pe=E-U+2*z,oe=k-j+2*z,Se=I-1+3*z,ge=E-1+3*z,n=k-1+3*z,m=_&255,b=Z&255,p=$&255,v=this.perm[m+this.perm[b+this.perm[p]]]%12,y=this.perm[m+Y+this.perm[b+Q+this.perm[p+ae]]]%12,P=this.perm[m+de+this.perm[b+U+this.perm[p+j]]]%12,O=this.perm[m+1+this.perm[b+1+this.perm[p+1]]]%12;let R=.6-I*I-E*E-k*k;R<0?u=0:(R*=R,u=R*R*this._dot3(this.grad3[v],I,E,k));let B=.6-H*H-V*V-J*J;B<0?f=0:(B*=B,f=B*B*this._dot3(this.grad3[y],H,V,J));let g=.6-se*se-Pe*Pe-oe*oe;g<0?M=0:(g*=g,M=g*g*this._dot3(this.grad3[P],se,Pe,oe));let C=.6-Se*Se-ge*ge-n*n;return C<0?h=0:(C*=C,h=C*C*this._dot3(this.grad3[O],Se,ge,n)),32*(u+f+M+h)}noise4d(t,o,c,u){const f=this.grad4,M=this.simplex,h=this.perm,A=(Math.sqrt(5)-1)/4,S=(5-Math.sqrt(5))/20;let _,Z,$,z,ee;const N=(t+o+c+u)*A,G=Math.floor(t+N),D=Math.floor(o+N),I=Math.floor(c+N),E=Math.floor(u+N),k=(G+D+I+E)*S,Y=G-k,Q=D-k,ae=I-k,de=E-k,U=t-Y,j=o-Q,H=c-ae,V=u-de,J=U>j?32:0,se=U>H?16:0,Pe=j>H?8:0,oe=U>V?4:0,Se=j>V?2:0,ge=H>V?1:0,n=J+se+Pe+oe+Se+ge,m=M[n][0]>=3?1:0,b=M[n][1]>=3?1:0,p=M[n][2]>=3?1:0,v=M[n][3]>=3?1:0,y=M[n][0]>=2?1:0,P=M[n][1]>=2?1:0,O=M[n][2]>=2?1:0,R=M[n][3]>=2?1:0,B=M[n][0]>=1?1:0,g=M[n][1]>=1?1:0,C=M[n][2]>=1?1:0,F=M[n][3]>=1?1:0,L=U-m+S,ne=j-b+S,W=H-p+S,he=V-v+S,K=U-y+2*S,X=j-P+2*S,fe=H-O+2*S,xe=V-R+2*S,ye=U-B+3*S,Re=j-g+3*S,Ve=H-C+3*S,ze=V-F+3*S,$e=U-1+4*S,Be=j-1+4*S,Ge=H-1+4*S,tt=V-1+4*S,Oe=G&255,Ne=D&255,De=I&255,je=E&255,ut=h[Oe+h[Ne+h[De+h[je]]]]%32,It=h[Oe+m+h[Ne+b+h[De+p+h[je+v]]]]%32,pt=h[Oe+y+h[Ne+P+h[De+O+h[je+R]]]]%32,He=h[Oe+B+h[Ne+g+h[De+C+h[je+F]]]]%32,Lt=h[Oe+1+h[Ne+1+h[De+1+h[je+1]]]]%32;let e=.6-U*U-j*j-H*H-V*V;e<0?_=0:(e*=e,_=e*e*this._dot4(f[ut],U,j,H,V));let i=.6-L*L-ne*ne-W*W-he*he;i<0?Z=0:(i*=i,Z=i*i*this._dot4(f[It],L,ne,W,he));let a=.6-K*K-X*X-fe*fe-xe*xe;a<0?$=0:(a*=a,$=a*a*this._dot4(f[pt],K,X,fe,xe));let s=.6-ye*ye-Re*Re-Ve*Ve-ze*ze;s<0?z=0:(s*=s,z=s*s*this._dot4(f[He],ye,Re,Ve,ze));let l=.6-$e*$e-Be*Be-Ge*Ge-tt*tt;return l<0?ee=0:(l*=l,ee=l*l*this._dot4(f[Lt],$e,Be,Ge,tt)),27*(_+Z+$+z+ee)}_dot(t,o,c){return t[0]*o+t[1]*c}_dot3(t,o,c,u){return t[0]*o+t[1]*c+t[2]*u}_dot4(t,o,c,u,f){return t[0]*o+t[1]*c+t[2]*u+t[3]*f}}class Ae extends et{constructor(t,o,c=512,u=512,f,M,h){super(),this.width=c,this.height=u,this.clear=!0,this.camera=o,this.scene=t,this.output=0,this._renderGBuffer=!0,this._visibilityCache=[],this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=Xa(),this.pdNoiseTexture=this._generateNoise(),this.gtaoRenderTarget=new At(this.width,this.height,{type:kt}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new Xe({defines:Object.assign({},bt.defines),uniforms:qe.clone(bt.uniforms),vertexShader:bt.vertexShader,fragmentShader:bt.fragmentShader,blending:Ie,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new wi,this.normalMaterial.blending=Ie,this.pdMaterial=new Xe({defines:Object.assign({},xt.defines),uniforms:qe.clone(xt.uniforms),vertexShader:xt.vertexShader,fragmentShader:xt.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new Xe({defines:Object.assign({},St.defines),uniforms:qe.clone(St.uniforms),vertexShader:St.vertexShader,fragmentShader:St.fragmentShader,blending:Ie}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new Xe({uniforms:qe.clone(Rt.uniforms),vertexShader:Rt.vertexShader,fragmentShader:Rt.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:qt,blendDst:vt,blendEquation:mt,blendSrcAlpha:Xt,blendDstAlpha:vt,blendEquationAlpha:mt}),this.blendMaterial=new Xe({uniforms:qe.clone(zt.uniforms),vertexShader:zt.vertexShader,fragmentShader:zt.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:Pi,blendSrc:qt,blendDst:vt,blendEquation:mt,blendSrcAlpha:Xt,blendDstAlpha:vt,blendEquationAlpha:mt}),this._fsQuad=new Bt(null),this._originalClearColor=new dt,this.setGBuffer(f?f.depthTexture:void 0,f?f.normalTexture:void 0),M!==void 0&&this.updateGtaoMaterial(M),h!==void 0&&this.updatePdMaterial(h)}setSize(t,o){this.width=t,this.height=o,this.gtaoRenderTarget.setSize(t,o),this.normalRenderTarget.setSize(t,o),this.pdRenderTarget.setSize(t,o),this.gtaoMaterial.uniforms.resolution.value.set(t,o),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(t,o),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(t,o){t!==void 0?(this.depthTexture=t,this.normalTexture=o,this._renderGBuffer=!1):(this.depthTexture=new Ti,this.depthTexture.format=Ci,this.depthTexture.type=_i,this.normalRenderTarget=new At(this.width,this.height,{minFilter:Zt,magFilter:Zt,type:kt,depthTexture:this.depthTexture}),this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0);const c=this.normalTexture?1:0,u=this.depthTexture===this.normalTexture?"w":"x";this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=c,this.gtaoMaterial.defines.DEPTH_SWIZZLING=u,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=c,this.pdMaterial.defines.DEPTH_SWIZZLING=u,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.normalRenderTarget.depthTexture}setSceneClipBox(t){t?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(t.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(t.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(t){t.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=t.radius),t.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=t.distanceExponent),t.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=t.thickness),t.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=t.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),t.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=t.scale),t.samples!==void 0&&t.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=t.samples,this.gtaoMaterial.needsUpdate=!0),t.screenSpaceRadius!==void 0&&(t.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=t.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(t){let o=!1;t.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=t.lumaPhi),t.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=t.depthPhi),t.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=t.normalPhi),t.radius!==void 0&&t.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=t.radius),t.radiusExponent!==void 0&&t.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=t.radiusExponent,o=!0),t.rings!==void 0&&t.rings!==this.pdRings&&(this.pdRings=t.rings,o=!0),t.samples!==void 0&&t.samples!==this.pdSamples&&(this.pdSamples=t.samples,o=!0),o&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=ui(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(t,o,c){switch(this._renderGBuffer&&(this._overrideVisibility(),this._renderOverride(t,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this._renderPass(t,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this._renderPass(t,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case Ae.OUTPUT.Off:break;case Ae.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=c.texture,this.copyMaterial.blending=Ie,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:o);break;case Ae.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=Ie,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:o);break;case Ae.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=Ie,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:o);break;case Ae.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this._renderPass(t,this.depthRenderMaterial,this.renderToScreen?null:o);break;case Ae.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalRenderTarget.texture,this.copyMaterial.blending=Ie,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:o);break;case Ae.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=c.texture,this.copyMaterial.blending=Ie,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:o),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this._renderPass(t,this.blendMaterial,this.renderToScreen?null:o);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}_renderPass(t,o,c,u,f){t.getClearColor(this._originalClearColor);const M=t.getClearAlpha(),h=t.autoClear;t.setRenderTarget(c),t.autoClear=!1,u!=null&&(t.setClearColor(u),t.setClearAlpha(f||0),t.clear()),this._fsQuad.material=o,this._fsQuad.render(t),t.autoClear=h,t.setClearColor(this._originalClearColor),t.setClearAlpha(M)}_renderOverride(t,o,c,u,f){t.getClearColor(this._originalClearColor);const M=t.getClearAlpha(),h=t.autoClear;t.setRenderTarget(c),t.autoClear=!1,u=o.clearColor||u,f=o.clearAlpha||f,u!=null&&(t.setClearColor(u),t.setClearAlpha(f||0),t.clear()),this.scene.overrideMaterial=o,t.render(this.scene,this.camera),this.scene.overrideMaterial=null,t.autoClear=h,t.setClearColor(this._originalClearColor),t.setClearAlpha(M)}_overrideVisibility(){const t=this.scene,o=this._visibilityCache;t.traverse(function(c){(c.isPoints||c.isLine||c.isLine2)&&c.visible&&(c.visible=!1,o.push(c))})}_restoreVisibility(){const t=this._visibilityCache;for(let o=0;o<t.length;o++)t[o].visible=!0;t.length=0}_generateNoise(t=64){const o=new Ya,c=t*t*4,u=new Uint8Array(c);for(let M=0;M<t;M++)for(let h=0;h<t;h++){const A=M,S=h;u[(M*t+h)*4]=(o.noise(A,S)*.5+.5)*255,u[(M*t+h)*4+1]=(o.noise(A+t,S)*.5+.5)*255,u[(M*t+h)*4+2]=(o.noise(A,S+t)*.5+.5)*255,u[(M*t+h)*4+3]=(o.noise(A+t,S+t)*.5+.5)*255}const f=new ai(u,t,t,Ri,Di);return f.wrapS=ft,f.wrapT=ft,f.needsUpdate=!0,f}}Ae.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};const yt={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class $a extends et{constructor(){super(),this.isOutputPass=!0,this.uniforms=qe.clone(yt.uniforms),this.material=new Ei({name:yt.name,uniforms:this.uniforms,vertexShader:yt.vertexShader,fragmentShader:yt.fragmentShader}),this._fsQuad=new Bt(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,o,c){this.uniforms.tDiffuse.value=c.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},Ai.getTransfer(this._outputColorSpace)===ki&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Ni?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Ii?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Li?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===zi?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Oi?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===si?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Ui&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(o),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Ha extends et{constructor(t,o,c=null,u=null,f=null){super(),this.scene=t,this.camera=o,this.overrideMaterial=c,this.clearColor=u,this.clearAlpha=f,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new dt}render(t,o,c){const u=t.autoClear;t.autoClear=!1;let f,M;this.overrideMaterial!==null&&(M=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(f=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:c),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(f),this.overrideMaterial!==null&&(this.scene.overrideMaterial=M),t.autoClear=u}}class Qa extends oi{constructor(){super(),this.name="RoomEnvironment";const t=new ot;t.deleteAttribute("uv");const o=new be({side:Fi}),c=new be,u=new ni(16777215,900,28,2);u.position.set(.418,16.199,.3),this.add(u);const f=new re(t,o);f.position.set(-.757,13.219,.717),f.scale.set(31.713,28.305,28.591),this.add(f);const M=new Vi(t,c,6),h=new Bi;h.position.set(-10.906,2.009,1.846),h.rotation.set(0,-.195,0),h.scale.set(2.328,7.905,4.651),h.updateMatrix(),M.setMatrixAt(0,h.matrix),h.position.set(-5.607,-.754,-.758),h.rotation.set(0,.994,0),h.scale.set(1.97,1.534,3.955),h.updateMatrix(),M.setMatrixAt(1,h.matrix),h.position.set(6.167,.857,7.803),h.rotation.set(0,.561,0),h.scale.set(3.927,6.285,3.687),h.updateMatrix(),M.setMatrixAt(2,h.matrix),h.position.set(-2.017,.018,6.124),h.rotation.set(0,.333,0),h.scale.set(2.002,4.566,2.064),h.updateMatrix(),M.setMatrixAt(3,h.matrix),h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),h.updateMatrix(),M.setMatrixAt(4,h.matrix),h.position.set(-2.193,-.369,-5.547),h.rotation.set(0,.516,0),h.scale.set(3.875,3.487,2.986),h.updateMatrix(),M.setMatrixAt(5,h.matrix),this.add(M);const A=new re(t,Qe(50));A.position.set(-16.116,14.37,8.208),A.scale.set(.1,2.428,2.739),this.add(A);const S=new re(t,Qe(50));S.position.set(-16.109,18.021,-8.207),S.scale.set(.1,2.425,2.751),this.add(S);const _=new re(t,Qe(17));_.position.set(14.904,12.198,-1.832),_.scale.set(.15,4.265,6.331),this.add(_);const Z=new re(t,Qe(43));Z.position.set(-.462,8.89,14.52),Z.scale.set(4.38,5.441,.088),this.add(Z);const $=new re(t,Qe(20));$.position.set(3.235,11.486,-12.541),$.scale.set(2.5,2,.1),this.add($);const z=new re(t,Qe(100));z.position.set(0,20,0),z.scale.set(1,.1,1),this.add(z)}dispose(){const t=new Set;this.traverse(o=>{o.isMesh&&(t.add(o.geometry),t.add(o.material))});for(const o of t)o.dispose()}}function Qe(d){return new Gi({color:0,emissive:16777215,emissiveIntensity:d})}const Ka={morning:{bg:"#cfa58c",env:.42,hemi:["#fff0e2","#a98468",.75],sun:["#ffcf96",3.3,[8,9.5,-12]],fill:["#ffe9d2",.75],lamps:{kitchen:1.2},dust:.55},day:{bg:"#a9bdb6",env:.44,hemi:["#ffffff","#b39a80",.66],sun:["#fff3da",2.35,[-6,13,-9]],fill:["#ffffff",.6],lamps:{},dust:.3},evening:{bg:"#5a4356",env:.24,hemi:["#ffcdb0","#5a4058",.5],sun:["#ff9a58",2.7,[-15,7.2,-5]],fill:["#e0a5b8",.42],lamps:{kitchen:2,table:5,living:5,bedroom:3,hall:2.6,bath:2.2,tv:2,balcony:2.5},dust:.35},night:{bg:"#1b2038",env:.1,hemi:["#8b9fe0","#2a2440",.42],sun:["#8fabff",.95,[6,12,-10]],fill:["#6a7cc0",.28],lamps:{bedroom:1.6,hall:.6,balcony:1.2},dust:0}},Ja={morning:8.2,day:14.4,evening:20.3,night:2.1},pi=1.6,es=me**pi;function ts(d,t,o,c,u){const{kit:f}=c,M=new ji(o);d.environment=M.fromScene(new Qa,.04).texture,M.dispose();const h=new dt,A=new Wi,S=new Yt,_=new Yt;d.background=h,S.castShadow=!0,S.shadow.mapSize.setScalar(u?4096:2048),S.shadow.bias=-4e-4,S.shadow.normalBias=.025*me,S.shadow.radius=3;const Z={left:-10,right:10,top:9,bottom:-9,near:1,far:45};for(const U of Object.keys(Z))S.shadow.camera[U]=Z[U]*me;S.target.position.set(5.5,0,4.5),_.position.set(9,9,16),_.target=S.target,t.add(A,S,S.target,_);const $=(U,j,H,V,J=!1)=>{const se=new ni(V,0,5*me,pi);return se.position.set(U,j,H),(u||!J)&&t.add(se),{light:se,power:0}},z={kitchen:$(1.73,1.6,.75,"#ffd59a",!0),table:$(2.1,1.75,2.75,"#ffc27a"),living:$(.75,1.4,8.2,"#ffad5c"),bedroom:$(8.95,.95,.7,"#ffad5c"),hall:$(6,1.9,7.2,"#ffd59a"),bath:$(10.2,1.9,7,"#fff0dc",!0),tv:$(3.6,.9,6.7,"#8fc4ff",!0),balcony:$(-.9,1.4,2.2,"#ffb35c",!0)},ee=new Ze(f.canvas(64,64,U=>{const j=U.createRadialGradient(32,32,1,32,32,31);j.addColorStop(0,"rgba(255,255,255,1)"),j.addColorStop(.4,"rgba(255,255,255,.4)"),j.addColorStop(1,"rgba(255,255,255,0)"),U.fillStyle=j,U.fillRect(0,0,64,64)})),N=(U,j=!1)=>{const H=new ri(new Zi({map:ee,color:U,transparent:!0,opacity:0,depthWrite:!1,blending:j?$t:Yi}));return H.userData.noAO=!0,t.add(H),H},G=Array.from({length:10},()=>N("#ffffff")),D=[["living",.4,1.47,8.6,1.5],["bedroom",8.82,.76,.32,1],["table",1.75,2.08,2.75,.8],["table",2.45,2.08,2.75,.8]].map(([U,j,H,V,J])=>{const se=N("#ffb566",!0);return se.position.set(j,H,V),se.scale.setScalar(J),{name:U,halo:se}}),I=Array.from({length:90},()=>[4+f.R()*3.2,.2+f.R()*1.8,.4+f.R()*3.6,f.R()*9]),E=new Ut(new Float32Array(I.length*3),3),k=new Xi(new ii().setAttribute("position",E),new qi({map:ee,color:"#ffe6b8",size:.03*me,transparent:!0,opacity:0,depthWrite:!1,blending:$t}));k.frustumCulled=!1,k.userData.noAO=!0,t.add(k);const Y=new dt,Q=new Te;let ae=!1;function de(U,j,H){const V=Ka[U.time],J=ae?1-Math.exp(-2.5*H):1,{pose:se}=U.owner;ae=!0,A.color.lerp(Y.set(V.hemi[0]),J),A.groundColor.lerp(Y.set(V.hemi[1]),J),A.intensity+=(V.hemi[2]-A.intensity)*J,S.color.lerp(Y.set(V.sun[0]),J),S.intensity+=(V.sun[1]-S.intensity)*J;const[Pe,oe,Se]=V.sun[2];S.position.lerp(Q.set(5.5+Pe,oe,4.5+Se),J),_.color.lerp(Y.set(V.fill[0]),J),_.intensity+=(V.fill[1]-_.intensity)*J,d.environmentIntensity+=(V.env-d.environmentIntensity)*J,h.lerp(Y.set(V.bg),J),c.ground.material.color.copy(h);for(const[b,p]of Object.entries(z)){const v=b==="tv"&&se!=="sofa"?0:V.lamps[b]??0;p.power+=(v-p.power)*J,p.light.intensity=p.power*es}c.tv.material.emissiveIntensity=se==="sofa"?.85+Math.sin(j*5)*.1:0,c.screen.material.emissiveIntensity=se==="type"?.9:0,c.shade.emissiveIntensity=z.living.power*.2,c.nightShade.emissiveIntensity=Math.min(1,z.bedroom.power*.4);for(const b of c.lampShades)b.emissiveIntensity=z.table.power*.5;c.bulbs.emissiveIntensity=z.balcony.power*(.75+.1*Math.sin(j*2));const ge=U.maya.x>.9&&U.maya.x<3.3&&U.maya.z>.7&&U.maya.z<2.5;for(const b of c.pendants)b.opacity+=((ge?.12:1)-b.opacity)*Math.min(1,J*4),b.depthWrite=b.opacity>.9;for(const{name:b,halo:p}of D)p.material.opacity=Math.min(.42,z[b].power*.09)*(b==="table"?c.pendants[0].opacity:1);const n=se==="cook"?1:se==="eat"?.6:0;G.forEach((b,p)=>{const v=(j*.32+p/10)%1,[y,P,O]=se==="eat"?[2.58,.87,2.48]:p%2?[2.07,1.13,.52]:[1.58,1.17,.3];b.position.set(y+Math.sin(j*1.4+p*2)*.05*v,P+v*.5,O),b.scale.setScalar(.06+v*.22),b.material.opacity=n*.34*Math.sin(v*Math.PI)}),k.material.opacity+=(V.dust-k.material.opacity)*J,I.forEach(([b,p,v,y],P)=>{E.setXYZ(P,b+Math.sin(j*.13+y)*.35,p+Math.sin(j*.21+y*2)*.2,v+Math.cos(j*.11+y)*.35)}),E.needsUpdate=!0;const m=Ja[U.time]+j/3600;c.hourHand.rotation.z=-m/12*Math.PI*2,c.minHand.rotation.z=-(m%1)*Math.PI*2}return{update:de,sun:S}}const gt=(d=0,t=0,o=0)=>new Te(d,t,o);function is(d,t){const o=n=>{let m=n*2654435761>>>0||1;return()=>(m^=m<<13,m>>>=0,m^=m>>>17,m^=m<<5,m>>>=0,m/4294967296)},c=o(7);function u(n,m,b){const p=document.createElement("canvas");return p.width=n,p.height=m,b(p.getContext("2d"),n,m),p}function f(n,m,b,p){const v=new Ze(u(n,m,b));return v.wrapS=v.wrapT=ft,v.colorSpace=Ct,v.anisotropy=8,p&&v.repeat.set(1/p,1/(p*m/n)),v}const M=(n,m,b,p=1)=>`hsla(${n},${m}%,${b}%,${p})`;function h(n,m,b,p,v,y,P,O){n.save(),n.beginPath(),n.rect(m,b,p,v),n.clip();const R=p>=v;for(let B=0;B<P;B++){const g=y()*(R?v:p),C=(R?v:p)*.05*y(),F=y()*6;n.strokeStyle=`rgba(${O},${.05+y()*.13})`,n.lineWidth=.6+y()*2.2,n.beginPath();for(let L=0;L<=10;L++){const ne=L/10,W=g+Math.sin(ne*5+F)*C;R?n.lineTo(m+ne*p,b+W):n.lineTo(m+W,b+ne*v)}n.stroke()}if(y()<.22){const B=m+p*(.2+y()*.6),g=b+v*(.3+y()*.4),C=Math.min(p,v)*.13;for(let F=3;F>0;F--)n.fillStyle=`rgba(${O},${.1})`,n.beginPath(),n.ellipse(B,g,C*F*(R?1.7:.8)/2,C*F*(R?.8:1.7)/2,0,0,7),n.fill()}n.restore()}function A(n,m,b,p,v,y=c){for(let P=0;P<p;P++){n.fillStyle=`rgba(${y()<.5?"0,0,0":"255,255,255"},${y()*v})`;const O=1+y()*2.5;n.fillRect(y()*m,y()*b,O,O)}}const S=f(512,512,(n,m,b)=>{n.fillStyle="#f6f1ea",n.fillRect(0,0,m,b),h(n,0,0,m,b,o(3),150,"70,40,20")},.8),_=f(128,128,(n,m,b)=>{n.fillStyle="#e9e9e9",n.fillRect(0,0,m,b);for(let p=0;p<16;p++)for(let v=0;v<16;v++){const y=(p+v)%2;n.fillStyle=y?"#ffffff":"#dedede",y?n.fillRect(p*8,v*8+1,8,6):n.fillRect(p*8+1,v*8,6,8)}A(n,m,b,500,.06)},.16),Z=f(512,512,(n,m,b)=>{n.fillStyle="#f8f8f8",n.fillRect(0,0,m,b);const p=o(5);for(let v=0;v<260;v++)n.fillStyle=`rgba(${p()<.5?"0,0,0":"255,255,255"},.009)`,n.beginPath(),n.ellipse(p()*m,p()*b,20+p()*60,8+p()*26,p()*3,0,7),n.fill();A(n,m,b,2500,.035,p)},1.8),$=f(128,128,(n,m,b)=>{n.fillStyle="#f2f2f2",n.fillRect(0,0,m,b),n.strokeStyle="rgba(255,255,255,.9)",n.lineWidth=3;for(let p=0;p<8;p++)n.beginPath(),n.moveTo(0,p*16),n.lineTo(m,p*16+30),n.stroke()},.3),z={p:{roughness:.72,map:Z,bumpMap:Z,bumpScale:.25},w:{roughness:.58,map:S,bumpMap:S,bumpScale:.5},f:{roughness:1,map:_,bumpMap:_,bumpScale:.7,side:_t},c:{roughness:.2},m:{roughness:.3,metalness:.8},l:{roughness:.6,map:$,side:_t}},ee=n=>new be({vertexColors:!0,...{Fabric:{roughness:1,bumpMap:t?_:null,bumpScale:.25},Wood:{roughness:.55,map:S},Paint:{roughness:.65},Ceramic:{roughness:.28},Metal:{roughness:.32,metalness:.75},Leaf:{roughness:.55,side:_t}}[n]}),N=n=>n[0]==="#"?["p",n]:[n[0],n.slice(1)],G=(n,m)=>{const[b,p]=N(n);return new be({...z[b],...t?{}:{bumpMap:null},color:p,...m})},D=[];function I(n,m,b=0,p=0,v=0,y){const P=new re(n,y?G(m,y===!0?{}:y):void 0);return P.position.set(b,p,v),P.castShadow=P.receiveShadow=!0,y?E(n):([P.userData.kind,P.userData.color]=N(m),D.push(P)),d.add(P),P}function E(n,m=1,b=1,p=1){n.computeBoundingBox();const v=n.boundingBox.getSize(gt()).multiply(gt(m,b,p)),y=n.attributes.position,P=n.attributes.normal,O=new Float32Array(y.count*2),R=!n.index;for(let B=0;B<y.count;B++){let g=R?B-B%3:B,C=0,F=0,L=0;for(let ye=0;ye<(R?3:1);ye++)C+=P.getX(g+ye),F+=P.getY(g+ye),L+=P.getZ(g+ye);C=Math.abs(C),F=Math.abs(F),L=Math.abs(L);const ne=y.getX(B)*m,W=y.getY(B)*b,he=y.getZ(B)*p;let K,X,fe,xe;F>=C&&F>=L?(K=ne,X=he,fe=v.x,xe=v.z):C>=L?(K=he,X=W,fe=v.z,xe=v.y):(K=ne,X=W,fe=v.x,xe=v.y),xe>fe&&([K,X]=[X,K]),O[B*2]=K,O[B*2+1]=X}return n.setAttribute("uv",new Ut(O,2)),n}function k(){d.updateMatrixWorld(!0);const n={},m=new dt,b=o(11),p=gt();for(const v of D){let y=v.geometry.index?v.geometry.toNonIndexed():v.geometry.clone();for(const K of Object.keys(y.attributes))K!=="position"&&K!=="normal"&&y.deleteAttribute(K);v.getWorldScale(p),E(y,p.x,p.y,p.z);const P=y.attributes.uv,O=b()*5,R=b()*5;for(let K=0;K<P.count;K++)P.setXY(K,P.getX(K)+O,P.getY(K)+R);y.applyMatrix4(v.matrixWorld),y.computeBoundingBox();const B=y.boundingBox.min.y,g=Math.max(.02,y.boundingBox.max.y-B),C=y.attributes.position,F=y.attributes.normal,L=new Float32Array(C.count*3);m.set(v.userData.color);const ne=1+(b()-.5)*.05,W=v.userData.flat?0:1;for(let K=0;K<C.count;K++){const X=C.getY(K),fe=ne*(1+W*(F.getY(K)*.06+((X-B)/g-.6)*.13-Math.max(0,1-X/.16)*.2));L[K*3]=m.r*fe,L[K*3+1]=m.g*fe,L[K*3+2]=m.b*fe}y.setAttribute("color",new Ut(L,3));const he=v.userData.kind+(v.castShadow?"1":"0");(n[he]??=[]).push(y),v.removeFromParent(),v.geometry.dispose()}for(const[v,y]of Object.entries(n)){const P=new re(ea(y),new be({...z[v[0]],vertexColors:!0}));P.castShadow=v[1]==="1",P.receiveShadow=!0,P.matrixAutoUpdate=!1,d.add(P)}D.length=0}const Y=(n,m,b,p,v,y,P,O=.02,R)=>I(new li(n,m,b,t?2:1,Math.min(O,n/2.01,m/2.01,b/2.01)),p,v,y,P,R),Q=(n,m,b,p,v,y,P,O)=>I(new Ji(n,m,b,n+m<.06?t?12:6:t?28:16),p,v,y,P,O),ae=(n,m,b,p,v,y=1,P=1,O=1,R)=>{const B=I(new Vt(n,...n<.05?t?[12,8]:[7,5]:t?[22,15]:[14,9]),m,b,p,v,R);return B.scale.set(y,P,O),B},de=(n,m,b,p,v,y,P=Math.PI*2,O)=>I(new Ki(n,m,t?10:5,t?40:24,P),b,p,v,y,O),U=(n,m,b,p,v,y)=>I(new Qi(n.map(P=>new ct(P[0],P[1])),t?28:18),m,b,p,v,y),j=(n,m,b,p=0,v=0,y=0,P)=>I(new $i(new Hi(n.map(O=>gt(...O))),n.length*(t?7:4),m,t?8:4),b,p,v,y,P);function H(n,m,b,p=.22,v=1){const y=new ot(n,m,b,...t?[16,6,16]:[9,4,9]),P=y.attributes.position,O=o(v),R=O()*6,B=O()*6;for(let C=0;C<P.count;C++){const F=P.getX(C)/(n/2),L=P.getZ(C)/(b/2),ne=Math.sqrt(Math.max(0,(1-F**6)*(1-L**6))),W=1-.05*(1-Math.abs(F*L))*(Math.abs(F)>Math.abs(L),1);P.setY(C,P.getY(C)*(p+(1-p)*ne)+Math.sin(F*3+R)*Math.cos(L*3+B)*m*.03*ne),P.setX(C,P.getX(C)*W),P.setZ(C,P.getZ(C)*W)}const g=ta(V(y));return g.computeVertexNormals(),g}const V=n=>(n.deleteAttribute("uv"),n.deleteAttribute("normal"),n),J=(n,m,b,p,v,y,P,O,R)=>I(H(n,m,b,O,Math.round((v+P)*97)+1),p,v,y,P,R);function se(n,m,b,p,v,y){const P=new Ee(p,v,46,8),O=P.attributes.position;for(let R=0;R<O.count;R++){const B=O.getX(R)/p+.5,g=.5-O.getY(R)/v;O.setZ(R,Math.sin(B*Math.PI*9)*.035*(.75+.4*g)+Math.sin(B*7+g*2)*.01),O.setX(R,O.getX(R)*(1-.1*Math.sin(g*Math.PI)))}return P.computeVertexNormals(),I(P,y,n,m,b)}function Pe(n,m,b,p,v,y,P,O=0){const R=f(Math.round(n*y),Math.round(m*y),P),B=new re(new Ee(n,m),new be({map:R,bumpMap:R,bumpScale:.6,roughness:1,alphaTest:.5}));return B.rotation.x=-Math.PI/2,B.rotation.z=O,B.position.set(b,v,p),B.receiveShadow=!0,d.add(B),B}function oe(n,m,b,p=.1){for(let v=0;v<b;v+=3)n.fillStyle=`rgba(0,0,0,${p*(v%6?1:.35)})`,n.fillRect(0,v,m,1);for(let v=0;v<m;v+=4)n.fillStyle=`rgba(255,255,255,${p*.55})`,n.fillRect(v,0,1,b);A(n,m,b,m*b/60,.1)}function Se(n,m,b,p,v,y){n.clearRect(0,0,m,b),n.strokeStyle=v,n.lineWidth=2.4;const P=(y?m:b)/7|0;for(let O=0;O<P;O++){const R=O*7+3.5,B=(c()-.5)*5;n.beginPath();for(const g of[0,1])y?(n.moveTo(R,g?b-p:p),n.lineTo(R+B,g?b-1:1)):(n.moveTo(g?m-p:p,R),n.lineTo(g?m-1:1,R+B));n.stroke()}}function ge(n,m,b,p,v,y="w#7c5238",P=.085){Y(b+.07,p+.07,.035,y,n,m,P,.008);const O=f(256,Math.round(256*p/b),v),R=new re(new Ee(b,p),new be({map:O,roughness:.6}));R.position.set(n,m,P+.0195),R.receiveShadow=!0,d.add(R)}return{rng:o,R:c,canvas:u,furniture:ee,tex:f,hsl:M,grainLines:h,speckle:A,T_GRAIN:S,T_PLASTER:Z,mesh:I,boxUV:E,bake:k,box:Y,cyl:Q,ball:ae,ring:de,turned:U,tube:j,puff:J,curtain:se,printed:Pe,knit:oe,fringe:Se,framed:ge}}function as(d,t){const o=is(d,t),{rng:c,R:u,canvas:f,furniture:M,tex:h,hsl:A,grainLines:S,speckle:_,T_GRAIN:Z,T_PLASTER:$,boxUV:z,bake:ee,box:N,cyl:G,ball:D,ring:I,turned:E,tube:k,curtain:Y,printed:Q,knit:ae,fringe:de,framed:U}=o,j="w#80543a",H="w#553828",V="p#efe5d3",J="m#c9a05a",se="p#34363c";function Pe(e,i){const a=i/4,s=a/5;e.fillStyle="#9a744f",e.fillRect(0,0,i,i);const l=(r,w,x,T)=>{if(r>i||w>i||r+x<0||w+T<0)return;const te=Math.round((r%i+i)%i*10)*131+Math.round((w%i+i)%i*10)*17+(x>T?1:0)|0,q=c(te+1);q(),e.fillStyle=A(30+q()*4,36+q()*6,60+q()*6),e.fillRect(r+1,w+1,x-2,T-2),S(e,r+1,w+1,x-2,T-2,q,7,"110,70,36"),e.fillStyle="rgba(255,235,205,.13)",e.fillRect(r+1,w+1,x-2,2),e.fillStyle="rgba(50,25,10,.16)",e.fillRect(r+1,w+T-3,x-2,2)};for(let r=-14;r<34;r++)for(let w=-2;w<4;w++)l(r*s+2*a*(w-4),r*s,a,s),l(r*s+a+2*a*(w-4),(r+1)*s-a,s,a),l(r*s+2*a*w,r*s,a,s),l(r*s+a+2*a*w,(r+1)*s-a,s,a)}function oe(e,i){const s=i/8;e.fillStyle="#8f7253",e.fillRect(0,0,i,i);for(let l=0;l<8;l++){const r=c(l+21);let w=-r()*i*.6;const x=[];for(;w<i;){const T=i*(.45+r()*.3);x.push([w,Math.min(T,i*1.6)]),w+=T}for(const[T,te]of x)e.fillStyle=A(33+r()*5,36+r()*10,68+r()*8),e.fillRect(T+1.5,l*s+1.5,te-3,s-3),S(e,T+1.5,l*s+1.5,te-3,s-3,r,22,"120,82,46")}}function Se(e,i){const s=i/4;for(let l=0;l<4;l++)for(let r=0;r<4;r++){const w=l*s,x=r*s,T=c(l*7+r*3+2),te=T()*4;e.save(),e.translate(w+s/2,x+s/2),e.fillStyle=A(42,24,84-te),e.fillRect(-s/2+1.5,-s/2+1.5,s-3,s-3),e.fillStyle=A(140,11,66+te);for(let q=0;q<4;q++)e.rotate(Math.PI/2),e.beginPath(),e.moveTo(0,0),e.quadraticCurveTo(s*.2,-s*.12,0,-s*.36),e.quadraticCurveTo(-s*.2,-s*.12,0,0),e.fill(),e.beginPath(),e.arc(-s/2,-s/2,s*.24,0,Math.PI/2),e.lineTo(-s/2,-s/2),e.fill();e.fillStyle=A(20,32,70),e.beginPath(),e.arc(0,0,s*.07,0,7),e.fill();for(let q=0;q<4;q++)e.rotate(Math.PI/2),e.beginPath(),e.arc(-s/2,-s/2,s*.12,0,Math.PI/2),e.lineTo(-s/2,-s/2),e.fill();e.restore(),e.strokeStyle="rgba(90,85,75,.55)",e.lineWidth=2,e.strokeRect(w,x,s,s)}_(e,i,i,5e3,.06)}function ge(e,i){e.fillStyle="#b9c4c3",e.fillRect(0,0,i,i);const a=12,s=i/a,l=i/14*2/1.5/1,r=i/14;for(let w=-1;w<16;w++)for(let x=-1;x<a+1;x++){const T=(x+(w&1?.5:0))*s+s/2,te=w*r+r/2,q=c((x+a)%a*13+(w+14)%14*5+3);q();const ue=q();e.fillStyle=ue<.14?A(165,10,80):ue<.2?A(168,13,72):A(60,10,90+q()*4),e.beginPath();for(let ie=0;ie<6;ie++){const le=ie*Math.PI/3+Math.PI/6;e.lineTo(T+Math.cos(le)*s*.545,te+Math.sin(le)*l*.475)}e.fill()}}function n(e,i){for(let a=0;a<8;a++){const s=c(a+60);e.fillStyle="#4b3a2c",e.fillRect(0,a*i/8,i,i/8),e.fillStyle=A(24+s()*6,24+s()*8,46+s()*9),e.fillRect(0,a*i/8+3,i,i/8-6),S(e,0,a*i/8+3,i,i/8-6,s,26,"50,30,18")}}function m(e,i,a,s,l,r=0,w=.55){const x=new Ee(a-e,s-i);x.rotateX(-Math.PI/2);const T=x.attributes.position,te=x.attributes.uv,q=(e+a)/2,ue=(i+s)/2,ie=Math.cos(r),le=Math.sin(r);for(let Me=0;Me<T.count;Me++){const pe=T.getX(Me)+q,We=T.getZ(Me)+ue;te.setXY(Me,pe*ie-We*le,pe*le+We*ie)}const ve=new re(x,new be({map:l,bumpMap:l,bumpScale:1.4,roughness:w}));return ve.position.set(q,0,ue),ve.receiveShadow=!0,d.add(ve),ve}const b=t?2048:1024,p=h(b,b,Pe,2.6);m(0,0,7.4,5.4,p,Math.PI/4,.5),m(0,5.4,4.4,9,p,Math.PI/4,.5),m(7.4,0,12.4,5.4,h(1024,1024,oe,1.5),0,.6),m(4.4,5.4,7.9,9,h(1024,1024,Se,1.4),0,.42),m(7.9,5.4,12.4,9,h(1024,1024,ge,1.44),0,.28),m(-1.7,.4,0,4,h(512,512,n,1.1),Math.PI/2,.8),N(12.7,.34,9.3,"w#6d4a35",6.2,-.19,4.5,.03),N(1.85,.26,3.75,"p#a49a8d",-.88,-.15,2.2,.03);for(const[e,i,a,s]of[[7.4,4.3,.14,1.2],[5.95,5.4,1.9,.14],[7.9,6.95,.14,1.3],[0,2.2,.14,1.2]])N(a,.02,s,j,e,.006,i,.004);const v=[],y=h(512,512,(e,i)=>{e.fillStyle="#b9b2c6",e.fillRect(0,0,i,i);for(let a=0;a<4;a++)for(let s=0;s<4;s++){e.save(),e.translate((a+.5+(s%2?.5:0))%4*i/4,(s+.5)*i/4),e.rotate((a+s)%2?.35:-.35),e.strokeStyle="#8c83a2",e.lineWidth=3,e.beginPath(),e.moveTo(0,34),e.quadraticCurveTo(5,0,0,-34),e.stroke();for(let l=0;l<5;l++)for(const r of[-1,1])e.fillStyle=l%2?"#cfc7d6":"#aba1ba",e.beginPath(),e.ellipse(r*11,22-l*13,11,4.6,r*-.7,0,7),e.fill();e.fillStyle="#d6c3c4",e.beginPath(),e.arc(0,-37,6,0,7),e.fill(),e.restore()}},1),P=h(512,512,(e,i)=>{e.fillStyle="#c9c4b6",e.fillRect(0,0,i,i);for(let a=0;a<8;a++)for(let s=-1;s<4;s++){const l=c((s+4)%4*5+a*11+9);l();const r=(s+a%2*.5)*i/4;e.fillStyle=A(45,30+l()*8,87+l()*6),e.beginPath(),e.roundRect(r+2,a*i/8+2,i/4-4,i/8-4,5),e.fill(),e.fillStyle="rgba(255,255,255,.4)",e.fillRect(r+8,a*i/8+5,i/4-16,3)}},.62),O=(e,i={})=>new be({color:e,roughness:.92,map:$,bumpMap:$,bumpScale:.6,...i});function R(e,i,a,s,l,r){const w=Math.abs(a-e)||.12,x=Math.abs(s-i)||.12,T=w+(x>w?0:.12),te=x+(w>x?0:.12),q=(e+a)/2,ue=(i+s)/2,ie=new re(z(new ot(T,l,te)),O(r,{transparent:!0})),le=new be({color:"#6b4a37",roughness:.6,map:Z,transparent:!0}),ve=new re(z(new li(T+.02,.035,te+.02,2,.01)),le),Me=new be({color:"#f4ecdd",roughness:.6,transparent:!0}),pe=new re(new ot(T+.035,.1,te+.035),Me);ie.position.set(q,l/2,ue),ve.position.y=l/2+.012,pe.position.y=-l/2+.05;for(const We of[ie,ve,pe])We.castShadow=We.receiveShadow=!0;return ie.add(ve,pe),ie.userData={w,d:x,mats:[ie.material,le,Me]},d.add(ie),l<1.5&&v.push(ie),ie}function B(e,i,a,s,l){const r=(x,T,te,q)=>{if(T-x<.01||q-te<.01)return;const ue=new ot(T-x,q-te,.14);ue.translate((x+T)/2,(te+q)/2,0);const ie=ue.attributes.position,le=ue.attributes.normal,ve=ue.attributes.uv;for(let pe=0;pe<ie.count;pe++)ve.setXY(pe,Math.abs(le.getX(pe))>.5?ie.getZ(pe):ie.getX(pe),Math.abs(le.getY(pe))>.5?ie.getZ(pe):ie.getY(pe));const Me=new re(ue,s);Me.castShadow=Me.receiveShadow=!0,d.add(Me)};let w=e;for(const[x,T,te,q]of l)r(w,x-T/2,0,a),r(x-T/2,x+T/2,0,te),r(x-T/2,x+T/2,q,a),w=x+T/2;r(w,i,0,a),N(i-e+.02,.04,.18,"w#6b4a37",(e+i)/2,a+.015,0,.01),N(i-e,.12,.03,V,(e+i)/2,.06,.085,.006),N(i-e,.05,.05,V,(e+i)/2,a-.04,.09,.015)}const g={kitchen:[5.6,1.5,.88,2.02],bedroom:[10.2,1.7,.98,2.08]};B(-.06,7.4,2.4,O("#c5cdb9"),[g.kitchen]),B(7.4,12.46,2.4,new be({map:y,roughness:.95}),[g.bedroom]);const C="#e9dfcd";R(0,0,0,1.6,1.3,"#c0c9b4"),R(0,2.8,0,9,1.3,"#c0c9b4"),R(12.4,0,12.4,5.4,1,"#b5aec3"),R(12.4,5.4,12.4,9,1,"#cddad6"),R(0,9,12.4,9,.2,C),R(7.4,0,7.4,3.7,.8,C),R(7.4,4.9,7.4,5.4,.8,C),R(4.4,5.4,5,5.4,.7,C),R(6.9,5.4,12.4,5.4,.7,C),R(4.4,5.4,4.4,9,.7,C),R(7.9,5.4,7.9,6.3,.7,C),R(7.9,7.6,7.9,9,.7,C);for(const e of[.4,4]){N(1.7,.035,.05,H,-.85,.78,e,.012),N(1.7,.03,.03,se,-.85,.08,e);for(let i=-1.6;i<0;i+=.13)G(.009,.009,.7,se,i,.43,e)}N(.06,.035,3.66,H,-1.7,.78,2.2,.012),N(.03,.03,3.6,se,-1.7,.08,2.2);for(let e=.5;e<4;e+=.13)G(.009,.009,.7,se,-1.7,.43,e);const F=new be({color:"#fff1d0",emissive:"#ffb54d",emissiveIntensity:0});for(const[e,i,a,s]of[[-1.62,.45,-.06,.45],[-1.62,3.95,-.06,3.95]]){for(const[r,w]of[[e,i]])G(.014,.014,1,H,r,1.25,w);const l=[];for(let r=0;r<=8;r++){const w=r/8,x=1.7-Math.sin(w*Math.PI)*.22-(w>.9?.35*(w-.9)*10:0);if(l.push([e+(a-e)*w,x,i+(s-i)*w]),r&&r<8){const T=new re(new Vt(.028,10,8),F);T.position.set(e+(a-e)*w,x-.045,i+(s-i)*w),d.add(T)}}k(l,.006,se)}L(-.75,2.55,.55);function L(e,i,a){Q(a*2,a*2,e,i,.012,260,(s,l)=>{s.clearRect(0,0,l,l),["#93a08e","#e6dbc6","#c9a08a","#e6dbc6","#93a08e","#e6dbc6"].forEach((w,x)=>{s.fillStyle=w,s.beginPath(),s.arc(l/2,l/2,l/2*(1-x*.16)-1,0,7),s.fill()}),s.globalCompositeOperation="source-atop",ae(s,l,l,.12),s.globalCompositeOperation="source-over"})}const ne=[];function W([e,i,a,s]){const l=s-a,r=(a+s)/2;for(const T of[-1,1])N(.07,l+.1,.2,V,e+T*(i/2+0),r,.02,.012),N(i+.14,.07,.2,V,e,r+T*(l/2),.02,.012);N(.05,l,.05,V,e,r,0,.01),N(i,.035,.04,V,e,r+l*.2,0,.008),N(i+.34,.045,.3,V,e,a-.03,.14,.014);const w=G(.014,.014,i+.95,J,e,s+.17,.2);w.rotation.z=Math.PI/2;for(const T of[-1,1]){D(.03,J,e+T*(i/2+.48),s+.17,.2),Y(e+T*(i/2+.23),(s+.16+a-.28)/2,.2,.44,s+.16-(a-.28),he[ne.length]);const te=I(.06,.012,J,e+T*(i/2+.23),a+.12,.2);te.rotation.x=Math.PI/2,te.scale.set(3,1.1,1)}const x=new re(new Ee(i+1.4,1.75),new Mt({toneMapped:!1}));x.position.set(e,.62,-.7),d.add(x),ne.push(x)}const he=["f#dcc6a6","f#efe3d2"];W(g.kitchen),W(g.bedroom);function K(e){const i={morning:["#f7c9a4","#fbe9cf"],day:["#8fc6e6","#e3f3f5"],evening:["#5e5c93","#f39a6b"],night:["#121a3c","#33406f"]}[e],a={morning:"#c9a69a",day:"#a9c4cc",evening:"#7a5876",night:"#1d264d"}[e],s={morning:"#8d9a6e",day:"#6f9a5c",evening:"#4d4a55",night:"#141c34"}[e],l=new Ze(f(768,512,(r,w,x)=>{const T=c(8),te=r.createLinearGradient(0,0,0,x*.72);if(te.addColorStop(0,i[0]),te.addColorStop(1,i[1]),r.fillStyle=te,r.fillRect(0,0,w,x),e==="night"){for(let q=0;q<90;q++)r.fillStyle=`rgba(255,255,255,${T()})`,r.fillRect(T()*w,T()*x*.6,2,2);r.fillStyle="#f6efce",r.beginPath(),r.arc(w*.62,x*.33,24,0,7),r.fill()}else{r.fillStyle=`rgba(255,255,255,${e==="day"?.75:.35})`;for(let q=0;q<5;q++){const ue=T()*w,ie=x*(.18+T()*.3);for(let le=0;le<5;le++)r.beginPath(),r.ellipse(ue+le*24,ie+Math.sin(le*2)*7,28,13,0,0,7),r.fill()}}for(let q=0;q<9;q++){const ue=q*92-20,ie=80+T()*110,le=70+T()*24,ve=x*.74-ie;r.fillStyle=a,r.fillRect(ue,ve,le,x),r.fillStyle="rgba(255,255,255,.12)",r.fillRect(ue,ve,le,5);for(let Me=0;Me<4;Me++)for(let pe=0;pe<8;pe++){const We=e==="night"||e==="evening";r.fillStyle=We&&T()<.4?"#ffcf7d":"rgba(255,255,255,.2)",ve+12+pe*20<x*.76&&r.fillRect(ue+9+Me*16,ve+12+pe*20,8,11)}}for(let q=0;q<34;q++){const ue=T()*w,ie=x*(.76+T()*.05),le=30+T()*34;r.fillStyle=s,r.globalAlpha=.75+T()*.25,r.beginPath(),r.ellipse(ue,ie,le,le*.8,0,0,7),r.fill()}r.globalAlpha=1,r.fillStyle=s,r.fillRect(0,x*.78,w,x)}));return l.colorSpace=Ct,l}const X={},fe=e=>{X[e]??=K(e);for(const i of ne)i.material.map=X[e],i.material.needsUpdate=!0};{const e=new re(new Ee(3.42,.78),new be({map:P,bumpMap:P,bumpScale:1.5,roughness:.22}));e.position.set(1.77,1.3,.074);const i=e.geometry.attributes.uv;for(let a=0;a<4;a++)i.setXY(a,i.getX(a)*3.42,i.getY(a)*.78);e.receiveShadow=!0,d.add(e)}const xe=(e,i)=>{const a=N(i,e,.006,se,0,e/2-.01,0,.002,!0),s=new Fe;return s.add(a),s.position.set(4.62,1.86,.126),d.add(s),s},ye=xe(.075,.012),Re=xe(.115,.008);Ve(1.7,1.1,2.1,.58,["#93a08e","#ebe1cd","#ebe1cd","#c9a08a","#ebe1cd","#ebe1cd"]);function Ve(e,i,a,s,l){Q(a,s,e,i,.012,260,(r,w,x)=>{de(r,w,x,16,"#e6d8bd");const T=w-28,te=l.length*3;for(let q=0;q<te;q++)r.fillStyle=l[q%l.length],r.fillRect(14+T*q/te,2,T/te+1,x-4);r.save(),r.beginPath(),r.rect(14,2,T,x-4),r.clip(),ae(r,w,x,.13),r.restore()})}const ze=(e,i,a)=>{e.save(),e.globalCompositeOperation="source-atop",ae(e,i,a,.09),e.restore()};Q(2.75,2.15,2.1,2.75,.012,260,(e,i,a)=>{de(e,i,a,14,"#d9ccb2"),e.fillStyle="#dccfb4",e.fillRect(12,2,i-24,a-4),e.fillStyle="#a9b59c";for(const[s,l]of[[44,26],[80,8]])e.fillRect(s,2,l,a-4),e.fillRect(i-s-l,2,l,a-4);ze(e,i,a)});const $e=[],Be=[];for(const e of[1.75,2.45]){const i=G(.004,.004,.5,se,e,2.42,2.75,{transparent:!0}),a=E([[0,.151],[.028,.149],[.06,.134],[.115,.095],[.15,.045],[.162,0],[.156,0],[.143,.045],[.108,.09],[.03,.125]],"c#e6dbc6",e,2.05,2.75,{transparent:!0});Be.push(i.material,a.material);const s=D(.035,"c#fff3d8",e,2.08,2.75,1,1,1,{emissive:"#ffb864",emissiveIntensity:0,transparent:!0});s.castShadow=!1,Be.push(s.material),$e.push(s.material);for(const l of[i,a,s])l.userData.noAO=!0}const Ge=new be({vertexColors:!0,roughness:1,side:_t,emissive:"#ffad55",emissiveIntensity:0});Q(2.65,3.1,2.4,6.7,.012,300,(e,i,a)=>{de(e,i,a,16,"#e4d8c0",!0);const s=15;e.fillStyle="#e6dbc6",e.fillRect(2,s,i-4,a-2*s),e.save(),e.beginPath(),e.rect(2,s,i-4,a-2*s),e.clip();const l=c(8),r=4,w=5,x=i/r,T=(a-2*s)/w;e.lineCap="round";for(const[te,q,ue]of[[0,"#8c6a54",7],[.16,"#c08a6d",3.5]])for(let ie=-w;ie<=r+w;ie++)for(const le of[1,-1]){e.strokeStyle=q,e.beginPath();for(let ve=0;ve<=w*6;ve++){const Me=(ie+te+le*ve/6)*x+(l()-.5)*5,pe=s+ve/6*T+(l()-.5)*4;e.lineWidth=ue,ve?e.lineTo(Me,pe):e.moveTo(Me,pe)}e.stroke()}e.restore(),ze(e,i,a)});const tt=(()=>{const e=new Ze(f(256,150,(a,s,l)=>{const r=a.createLinearGradient(0,0,0,l);r.addColorStop(0,"#7fc0e0"),r.addColorStop(.6,"#d8ecd8"),a.fillStyle=r,a.fillRect(0,0,s,l),a.fillStyle="#6fae5c",a.beginPath(),a.ellipse(70,150,150,56,0,0,7),a.fill(),a.fillStyle="#4f8f4a",a.beginPath(),a.ellipse(210,155,120,50,0,0,7),a.fill(),a.fillStyle="#fff",a.beginPath(),a.ellipse(130,104,20,10,0,0,7),a.arc(152,95,8,0,7),a.fill(),a.fillStyle="#b9743c",a.beginPath(),a.ellipse(124,101,9,7,0,0,7),a.fill()}));e.colorSpace=Ct;const i=new re(new Ee(1.34,.76),new be({color:"#0c0d10",roughness:.15,emissive:"#ffffff",emissiveMap:e,emissiveIntensity:0}));return i.rotation.y=-Math.PI/2,i.position.set(4.1225,.965,6.7),d.add(i),i})(),Oe=Ge.clone();Q(3,1.9,10,3.55,.012,300,(e,i,a)=>{e.clearRect(0,0,i,a),e.fillStyle="#e9dfcf",e.beginPath(),e.roundRect(3,3,i-6,a-6,34),e.fill(),e.save(),e.clip(),e.strokeStyle="#a99fb9",e.lineWidth=7;for(let s=-4;s<16;s++){e.beginPath();for(let l=0;l<=a;l+=10)e.lineTo(s*76+Math.abs(l%152-76),l);e.stroke(),e.beginPath();for(let l=0;l<=a;l+=10)e.lineTo(s*76+76-Math.abs(l%152-76),l);e.stroke()}ae(e,i,a,.1),_(e,i,a,16e3,.13),e.restore(),e.strokeStyle="#a99fb9",e.lineWidth=8,e.beginPath(),e.roundRect(12,12,i-24,a-24,27),e.stroke()});const Ne=new Fe,De=new Fe;De.visible=!1,d.add(Ne,De);const je=(()=>{const e=new re(new Ee(.35,.225),new be({color:"#15181d",roughness:.2,emissive:"#9cc2ea",emissiveIntensity:0}));return e.position.set(7.739,.902,1.55),e.rotation.set(0,Math.PI/2,0),e.rotateX(-.18),d.add(e),e})();U(8.25,1.62,.42,.52,(e,i,a)=>{e.fillStyle="#f3ead8",e.fillRect(0,0,i,a),e.strokeStyle="#6b7f5e",e.lineWidth=5,e.beginPath(),e.moveTo(i/2,a*.88),e.quadraticCurveTo(i*.55,a*.5,i/2,a*.14),e.stroke();for(let s=0;s<7;s++)for(const l of[-1,1])e.fillStyle=s%2?"#7f9a6c":"#5f7f58",e.beginPath(),e.ellipse(i/2+l*32,a*(.76-s*.09),34,13,l*-.6,0,7),e.fill()}),U(11.85,1.72,.4,.3,(e,i,a)=>{e.fillStyle="#e9c9b0",e.fillRect(0,0,i,a),e.fillStyle="#f3e6c9",e.beginPath(),e.arc(i*.66,a*.38,30,0,7),e.fill(),e.fillStyle="#a98fb0",e.beginPath(),e.moveTo(0,a),e.lineTo(i*.3,a*.4),e.lineTo(i*.62,a),e.fill(),e.fillStyle="#7f7396",e.beginPath(),e.moveTo(i*.3,a),e.lineTo(i*.7,a*.52),e.lineTo(i,a),e.fill()}),U(11.85,1.33,.3,.3,(e,i,a)=>{e.fillStyle="#8fa392",e.fillRect(0,0,i,a),e.fillStyle="#f7f1e4",e.beginPath(),e.ellipse(i*.5,a*.62,58,62,0,0,7),e.fill(),e.fillStyle="#b9743c";for(const s of[-1,1])e.beginPath(),e.ellipse(i*.5+s*56,a*.52,22,46,s*.25,0,7),e.fill();e.beginPath(),e.ellipse(i*.5,a*.4,52,34,0,0,7),e.fill(),e.fillStyle="#f7f1e4",e.fillRect(i*.47,a*.26,16,90),e.fillStyle="#2b2320";for(const s of[-1,1])e.beginPath(),e.arc(i*.5+s*25,a*.54,7,0,7),e.fill();e.beginPath(),e.ellipse(i*.5,a*.7,14,10,0,0,7),e.fill()});const ut=new be({roughness:.12,map:h(128,256,(e,i,a)=>{const s=e.createLinearGradient(0,0,i,a);s.addColorStop(0,"#eef4f1"),s.addColorStop(.5,"#b9cdd0"),s.addColorStop(1,"#d9d3cc"),e.fillStyle=s,e.fillRect(0,0,i,a),e.fillStyle="rgba(255,255,255,.45)";for(const[l,r]of[[.2,.16],[.44,.05]])e.beginPath(),e.moveTo(i*(l+.5),0),e.lineTo(i*(l+.5+r),0),e.lineTo(i*(l-.3+r),a),e.lineTo(i*(l-.3),a),e.fill()})});Q(.8,2.2,5.95,6.9,.012,300,(e,i,a)=>{de(e,i,a,16,"#eadcc0",!0),e.fillStyle="#6f8584",e.fillRect(2,14,i-4,a-28),e.strokeStyle="#e7cfa4",e.lineWidth=5,e.strokeRect(16,28,i-32,a-56);for(let s=0;s<6;s++){const l=78+s*(a-150)/5;e.fillStyle="#e7cfa4",e.beginPath(),e.moveTo(i/2,l-42),e.lineTo(i/2+62,l),e.lineTo(i/2,l+42),e.lineTo(i/2-62,l),e.fill(),e.fillStyle="#c39a80",e.beginPath(),e.moveTo(i/2,l-28),e.lineTo(i/2+42,l),e.lineTo(i/2,l+28),e.lineTo(i/2-42,l),e.fill(),e.fillStyle="#6f8584",e.beginPath(),e.arc(i/2,l,9,0,7),e.fill()}e.save(),e.beginPath(),e.rect(2,14,i-4,a-28),e.clip(),ae(e,i,a,.14),e.restore()}),Q(.95,.5,6.1,8.55,.013,320,(e,i,a)=>{e.fillStyle="#a98a5c",e.fillRect(0,0,i,a),_(e,i,a,24e3,.3),e.fillStyle="#4a3626";for(const[s,l,r]of[[i*.3,a*.56,-.3],[i*.5,a*.42,.05],[i*.7,a*.58,.3]]){e.save(),e.translate(s,l),e.rotate(r),e.beginPath(),e.ellipse(0,12,17,14,0,0,7),e.fill();for(const[w,x]of[[-20,-5],[-8,-17],[8,-17],[20,-5]])e.beginPath(),e.ellipse(w,x,6.5,8.5,0,0,7),e.fill();e.restore()}e.strokeStyle="#4a3626",e.lineWidth=6,e.strokeRect(8,8,i-16,a-16)});for(const e of[-1,1])N(.09,.24,.2,j,6.1+e*.52,.12,8.98,.01);N(1,.24,.06,"w#5f7f78",6.1,.12,9,.01);{const e=new ia;e.moveTo(-.28,.2),e.lineTo(.28,.2),e.lineTo(.28,1.32),e.absarc(0,1.32,.28,0,Math.PI,!1),e.closePath();const i=new aa(e,24),a=i.attributes.position,s=i.attributes.uv;for(let r=0;r<a.count;r++)s.setXY(r,a.getX(r)/.56+.5,(a.getY(r)-.2)/1.4);const l=new re(i,ut);l.rotation.y=Math.PI/2,l.position.set(4.512,0,8.5),d.add(l)}(()=>{const e=new Fe;for(const i of[k([[7.68,1.4,8.44],[7.64,1.1,8.35],[7.64,.86,8.45],[7.64,1.1,8.54],[7.68,1.4,8.46]],.012,"f#c13f34",0,0,0,!0),k([[7.68,1.39,8.45],[7.65,1,8.47],[7.65,.72,8.49]],.012,"f#c13f34",0,0,0,!0),I(.03,.007,"m#c9a05a",7.65,.69,8.49,void 0,!0)])e.add(i);return d.add(e),e})();{G(.452,.445,.01,"c#a9d3d8",11.3,.46,8.48).scale.set(1.64,1,.77);const i=new re(new Ht(.292,48),ut);i.position.set(10,1.3,5.468),d.add(i)}Q(1.05,.65,11.1,7.65,.013,320,(e,i,a)=>{e.clearRect(0,0,i,a),e.fillStyle="#b9c3b4",e.beginPath(),e.roundRect(4,4,i-8,a-8,46),e.fill(),e.save(),e.clip();const s=c(3);for(let l=0;l<9e3;l++){e.strokeStyle=`rgba(${s()<.5?"255,252,240":"104,118,100"},${.12+s()*.25})`;const r=s()*i,w=s()*a,x=s()*7;e.beginPath(),e.moveTo(r,w),e.lineTo(r+Math.cos(x)*9,w+Math.sin(x)*9),e.stroke()}e.strokeStyle="#f3eee0",e.lineWidth=9,e.beginPath(),e.roundRect(26,26,i-52,a-52,30),e.stroke(),e.restore()}),ee(),t||d.traverse(e=>{e instanceof re&&e.material instanceof be&&(e.material.bumpMap=null)});{const r=f(1296,837.0000000000001,(T,te,q)=>{T.shadowColor="rgba(40,18,8,.62)",T.shadowBlur=20,T.shadowOffsetX=4e3;for(const[ie,le,ve,Me]of sa)T.fillRect((ie- -1.8)*90-4e3,(le- -.1)*90,(ve-ie)*90,(Me-le)*90)}),w=new Ze(r);w.colorSpace=Ct;const x=new re(new Ee(14.4,9.3),new Mt({map:w,transparent:!0,depthWrite:!1}));x.rotation.x=-Math.PI/2,x.position.set(-1.8+14.4/2,.0165,-.1+9.3/2),x.renderOrder=1,x.userData.noAO=!0,d.add(x)}const It=new Ze(f(64,64,e=>{const i=e.createRadialGradient(32,32,2,32,32,32);i.addColorStop(0,"rgba(20,10,8,.55)"),i.addColorStop(1,"rgba(35,15,8,0)"),e.fillStyle=i,e.fillRect(0,0,64,64)})),pt=(e,i)=>{const a=new re(new Ee(e,i),new Mt({map:It,transparent:!0,depthWrite:!1}));return a.rotation.x=-Math.PI/2,a.renderOrder=2,a.userData.noAO=!0,d.add(a),a},He=new re(new Ht(40,48),new Mt({color:"#ffffff"}));He.rotation.x=-Math.PI/2,He.position.set(5.5,-.4,4.5),d.add(He);{const e=f(256,256,a=>{const s=a.createImageData(256,256);for(let l=0;l<65536;l++){const r=(l%256-127.5)/127.5,w=((l/256|0)-127.5)/127.5,x=Math.max(0,1-Math.hypot(r,w));s.data[l*4+3]=x*x*(3-2*x)*105+(u()-.5)*5*+(x>.02)}a.putImageData(s,0,0)}),i=pt(20,15.5);i.material.map=new Ze(e),i.position.set(5.4,-.39,4.9)}function Lt(e){e.updateMatrixWorld(!0);const i=[];e.traverse(a=>{a instanceof re&&i.push(a)});for(const a of i){const s=a.geometry.getAttribute("position"),l=new Ot(new Float32Array(s.count*3),3);for(let x=0;x<s.count;x++)l.setXYZ(x,s.getX(x),s.getY(x),s.getZ(x));a.geometry.setAttribute("position",l.applyMatrix4(a.matrixWorld)),a.geometry.computeBoundingBox(),a.geometry.computeBoundingSphere(),a.position.set(0,0,0),a.quaternion.identity(),a.scale.set(1,1,1);const r=a.material.name,w=r.replace(/Flat|Sleep|Night/,"");a.material=r==="ShadeNight"?Oe:w==="Shade"?Ge:M(w),(w==="Wood"||w==="Fabric")&&o.boxUV(a.geometry),a.castShadow=w!=="Shade",a.receiveShadow=!0,(r==="FabricFlat"?Ne:r==="FabricSleep"?De:d).add(a)}}return{kit:o,walls:v,setView:fe,furnish:Lt,ground:He,blob:pt,tv:tt,screen:je,shade:Ge,nightShade:Oe,lampShades:$e,pendants:Be,bulbs:F,hourHand:ye,minHand:Re,blanketFlat:Ne,blanketSleep:De}}const ss=.24;function os(d,t,o){const{ball:c,cyl:u,mesh:f,tube:M,tex:h,speckle:A}=t,S=new Map,_=new Map,Z=(...G)=>{const D=new Fe;return D.add(...G),D};function $(){const G=h(256,128,(I,E,k)=>{I.fillStyle="#cfe04e",I.fillRect(0,0,E,k),A(I,E,k,5e3,.2),I.strokeStyle="#fbfbef",I.lineWidth=7,I.beginPath();for(let Y=0;Y<=E;Y+=4)I.lineTo(Y,k/2+Math.sin(Y/E*Math.PI*4)*k*.27);I.stroke()}),D=new re(new Vt(.09,24,16),new be({map:G,bumpMap:G,roughness:1}));return D.castShadow=!0,Z(D)}const z=()=>Z(c(1,"f#e9dcc3",0,-.022,0,.066,.02,.15,!0),c(1,"f#f3ecdf",0,-.012,-.01,.056,.02,.13,!0),c(1,"f#5a6796",0,-.008,.055,.07,.066,.098,!0),M([[-.066,-.005,-.005],[-.05,.04,-.008],[0,.056,-.01],[.05,.04,-.008],[.066,-.005,-.005]],.015,"f#f3ecdf",0,0,0,!0),c(.02,"f#f3ecdf",0,.06,.05,1,1,1,!0));function ee(){const G=Array.from({length:7},(I,E)=>{const k=u(.042,.042,.026,E%2?"f#f3ecdf":"f#c4604a",0,0,-.1+E*.025,!0);return k.rotation.x=Math.PI/2,k.scale.z=.7,k}),D=f(new na(.036,.07,6,14),"f#c4604a",.06,0,.085,!0);return D.rotation.z=Math.PI/2,D.scale.z=.8,Z(...G,c(.046,"f#c4604a",.01,0,.08,1.1,.7,1,!0),D)}function N(G){const D=_.get(G)?.clone(!0),I=new Fe;if(!D)return I;D.position.set(0,0,0);const E=new oa().setFromObject(D),k=E.getSize(new Te),Y=new Fe;return D.position.copy(E.getCenter(new Te)).negate(),Y.add(D),Y.scale.setScalar(ss/Math.max(k.x,k.y,k.z)),I.add(Y),I.traverse(Q=>{Q.castShadow=!0}),I}return{async load(){const{scene:G}=await o.loadAsync(ci("things"));for(const D of[...G.children])_.set(D.name,D);G.traverse(D=>{D.name&&!_.has(D.name)&&_.set(D.name,D)})},show(G,D,I,E,k,Y){let Q=S.get(G);Q||(Q=D.kind==="treat"?N(D.id):D.kind==="ball"?$():D.kind==="sock"?ee():z(),S.set(G,Q),Q.scale.setScalar(at),d.add(Q)),Q.position.set(I,E,k),Q.rotation.y=Y,Q.visible=!0},hideAll(){for(const G of S.values())G.visible=!1}}}const wt=Ft.clamp,ns=.036;function rs(d,t,o){const c=!matchMedia("(pointer:coarse)").matches,u=new oi,f=new Fe,M=new ra({antialias:!0});M.shadowMap.enabled=!0,M.shadowMap.type=la,M.toneMapping=si,d.prepend(M.domElement);const h=new ca(36,1,.2,170);u.add(f);const A=as(f,c);A.setView(o),f.scale.setScalar(me),f.updateMatrixWorld(!0);const S=ts(u,f,M,A,c);f.userData.fixedShadow=!0,Na(M,S.sun);let _=null,Z=Math.min(devicePixelRatio,c?2:1.75),$=0,z=0,ee=!1;if(c){_=new Wa(M,new At(4,4,{type:kt,samples:4})),_.addPass(new Ha(u,h));const g=new Ae(u,h,4,4);g.updateGtaoMaterial({radius:.32*me,distanceExponent:1.4,thickness:1.2*me,scale:1.15,samples:12}),g.updatePdMaterial({lumaPhi:10,depthPhi:2,normalPhi:3,radius:5,rings:2,samples:12}),g.blendIntensity=.85;const C=g._overrideVisibility.bind(g);g._overrideVisibility=()=>{C(),u.traverse(F=>{(F instanceof ri||F.userData.noAO)&&F.visible&&(F.visible=!1,g._visibilityCache.push(F))})},_.addPass(g),_.addPass(new $a)}function N(){const g=d.clientWidth,C=d.clientHeight;!g||!C||(M.setPixelRatio(Z),M.setSize(g,C),_?.setPixelRatio(Math.min(Z,1.5)),_?.setSize(g,C),h.aspect=g/C,h.updateProjectionMatrix(),ee&&(_?_.render():M.render(u,h)))}new ResizeObserver(N).observe(d),N();const G=new fa,D=Ia(G,d),I=new Promise(g=>{G.onLoad=g}),E=da(D),k=Oa(u,D),Y=os(f,A.kit,D);u.add(E.root);const Q=Promise.all([Y.load(),D.loadAsync(ci("flat")).then(({scene:g})=>A.furnish(g))]),ae=Si(0,[],!0);ae.owner.phase="free",ae.position={x:0,z:-9999};let de=0,U=0,j=0,H=0,V=0,J=!1,se=!1;function Pe(g,C,F){const L=g.maya,ne=L.speed*me,W=(Re,Ve,ze)=>Re+(Ve-Re)*(1-Math.exp(-ze*F)),he=Ft.smoothstep(ne,.04,.72);de=W(de,L.dig>0?1:0,12),j=W(j,Math.min(1,L.dip*2.5),10),E.root.position.set(L.x*me,L.y*me,L.z*me),E.root.rotation.y=L.heading;const K=se?Math.atan2(Math.sin(L.heading-V),Math.cos(L.heading-V)):0;V=L.heading,se=!0,U=W(U,wt(-K/Math.max(F,.001)*.018,-.11,.11)*he,8),H=L.dig>0?H+F:0,ae.activity=L.dig>0?{kind:"dig",sectorIndex:1,elapsed:H%.45,duration:.45}:null,ae.search.sectors[1].digs=Math.floor(H/.45),ae.carried=L.carry?{sectorIndex:0,bites:0}:null;const X=ha(g),fe=ae.owner;fe.position.x=X.x*me,fe.position.z=X.z*me,fe.reaction=g.owner.act==="pet"&&g.owner.busy>0?{kind:"pet",age:2.4-g.owner.busy,target:{x:L.x*me,z:L.z*me}}:null;const xe=L.rest?Ft.smoothstep(L.rest.age,.35,1):0,ye=L.shake>0&&!J;J=L.shake>0,E.animate(ae,{time:C,dt:F,distance:L.distance*me,speed:ne,moving:he,runBlend:0,sniffBlend:0,turnLean:U,digBlend:de,muzzleStarted:-1/0,pickup:!1,hindTurnSpeed:t.hindTurnSpeed,hindStepHeight:t.hindStepHeight,home:{lie:xe,dip:j,bark:Math.max(0,Math.sin(L.bark*18)),shake:ye}})}const oe=new Te,Se=new Te,ge=new Te;function n(g,C){Y.hideAll();for(const X of g.loose)Y.show(X.id,X,X.x,X.y,X.z,X.turn);const F=g.owner.took&&g.owner.busy<1.45;F?m+=(1-m)*(1-Math.exp(-7*C)):m=0;const L=new Map,ne=X=>{const fe=(L.get(X)??0)+1;return L.set(X,fe),fe>1?`${X}#${fe}`:X};for(const X of g.stashes)oe.set(X.x,X.y,X.z),F&&X===g.owner.took&&oe.lerp(f.worldToLocal(k.hand(ge)),m),Y.show(ne(X.id),X,oe.x,oe.y,oe.z,X.turn);const{flight:W}=g,{carry:he,heading:K}=g.maya;if(W){const X=wt(W.age,0,1);W.age<0?f.worldToLocal(k.hand(oe)):oe.set(W.from.x,W.from.y,W.from.z).lerp(ge.set(W.to.x,W.to.y,W.to.z),X),Y.show(W.thing.id,W.thing,oe.x,oe.y+Math.sin(X*Math.PI)*1.1,oe.z,X*9)}he&&(E.root.updateMatrixWorld(!0),f.worldToLocal(E.mouthPoint(Se)),Y.show(ne(he.id),he,Se.x+Math.sin(K)*.02,Se.y-.02,Se.z+Math.cos(K)*.02,K+(he.kind==="sock"||he.kind==="treat"?Math.PI/2:0)))}let m=0;const b=A.blob(.75*at,1.15*at),p=A.blob(.8*at,.8*at),v=new Te,y=new Te;let P=!1;function O(g,C,F){const L=Math.max(1,1.7/h.aspect),{maya:ne}=g,W=P?1-Math.exp(-4*F):1;P=!0,v.lerp(C?oe.set(5.35,0,4.7):oe.set(wt(ne.x,1.2,10),0,wt(ne.z,1.6,7.4)),W),y.lerp(C?oe.set(0,17*L,10*L):oe.set(0,5.3,3.8),W),h.position.copy(v).add(y).multiplyScalar(me),h.lookAt(v.x*me,.2*me,v.z*me),h.updateMatrixWorld()}let R=o;function B(g,C,F,L,ne=!1){g.time!==R&&A.setView(R=g.time),k.update(g,C,F),Pe(g,C,F),n(g,F),S.update(g,C,F),A.blanketFlat.visible=!k.covered,A.blanketSleep.visible=k.covered;const{maya:W}=g;b.position.set(W.x,W.y+(W.rest?.019:.026),W.z),b.rotation.z=W.heading,b.material.opacity=W.rest&&W.rest.age<1?0:.9,p.visible=k.standing,p.position.set(g.owner.x,.018,g.owner.z);for(const he of A.walls){const{w:K,d:X,mats:fe}=he.userData,xe=K>X&&Math.abs(W.x-he.position.x)<K/2+.35&&W.z<he.position.z+X/2&&W.z>he.position.z-X/2-.8,ye=fe[0].opacity+((xe?.22:1)-fe[0].opacity)*(1-Math.exp(-10*F));for(const Re of fe)Re.opacity=ye}O(g,L,F),!ne&&(++z>40&&document.visibilityState==="visible"&&($=$*.97+F*.03,$>ns&&(_||Z>1)&&(_?(_.dispose(),_=null):Z=Math.max(1,Z-.35),N(),$=z=0)),M.info.reset(),_?_.render(F):M.render(u,h),ee=!0)}return M.info.autoReset=!1,{render:B,async prepare(g){await Promise.race([Promise.all([I,Q]),new Promise(C=>setTimeout(C,2e4))]),await new Promise(C=>setTimeout(C)),B(g,0,1/60,!1),await M.compileAsync(u,h)},screen(g,C,F){return oe.set(g*me,C*me,F*me).project(h),{x:(oe.x*.5+.5)*d.clientWidth,y:(-oe.y*.5+.5)*d.clientHeight}},ownerScreen(){return k.speechPoint(oe).project(h),{x:(oe.x*.5+.5)*d.clientWidth,y:(-oe.y*.5+.5)*d.clientHeight}},footfalls:()=>E.footfalls(),stats:()=>({drawCalls:M.info.render.calls,occlusion:_!==null,ratio:Z}),parts:{scene:u,camera:h,renderer:M,maya:E,owner:k,rooms:A}}}const ls={morning:"Утро",day:"День",evening:"Вечер",night:"Ночь"},we=document.querySelector("#viewport"),st=matchMedia("(pointer:coarse) and (max-width:1100px)"),mi=ua(),Ye=pa(),ce=ma(za(),La());document.title="MAYA — дома";we.setAttribute("aria-label","Квартира, где живёт Майя");we.dataset.place="home";xi(we);const cs=(...d)=>d.find(t=>!Object.values(Ye).some(o=>o.includes(t)))??d[0],Gt=()=>cs("KeyM","KeyO","KeyV"),vi=d=>d.replace("Key",""),jt=document.querySelector("#search-status");jt.setAttribute("aria-label","Вкусняшки и тайники");jt.innerHTML=`<p class="flat-count">${Kt("bone")}<span>Вкусняшки</span><b></b></p><p class="flat-count">${Kt("dig")}<span>Тайники</span><b></b></p>`;const[fs,ds]=jt.querySelectorAll("b"),Ce=document.createElement("p");Ce.className="flat-tip";Ce.setAttribute("role","status");const Ue=va(),Je=Ma();Ue.element.hidden=Je.element.hidden=!0;const Dt=Ua(we),Le=document.createElement("button");Le.type="button";Le.className="flat-whole";Le.innerHTML="<span></span><kbd></kbd>";let Ke=!0,nt=!1,ei=ce.revision,Et=null,rt=st.matches?"touch":"keyboard";const _e=ba(we,Ye,{canOpen:()=>!Ke&&!lt.showingLibrary&&ce.leaving===null,onOpen(d){ke.pauseRelease(),d.querySelector(".pause-findings").replaceChildren(...ce.stashes.map(t=>{const o=document.createElement("li"),c=ka.find(u=>u.id===t.place);return o.textContent=`${t.name[0].toUpperCase()}${t.name.slice(1)} · ${c?.label??"на полу"}`,o})),d.querySelector(".pause-collection").textContent=ce.stashes.length?"":"Пока ничего не спрятано.",d.querySelector(".pause-collection").hidden=ce.stashes.length>0},simple:!0,onClose:()=>ke.release(),device:()=>rt,help:(d,t)=>d==="touch"?"Одна кнопка справа: взять вкусняшку, спрятать её, запрыгнуть на диван. Подпись подскажет.":d==="gamepad"?"Вся квартира: △. Пауза: Options.":`Вся квартира: ${vi(Gt())}. Пауза: ${t}.`});_e.element.querySelector(".pause-findings").previousElementSibling.textContent="Тайники";const ht=document.createElement("button");ht.type="button";ht.className="tutorial-reset";ht.textContent="Пойти гулять";ht.addEventListener("click",Mi);_e.panel.append(ht);document.querySelector("#map-hud").append(Le,_e.button);we.append(Ce,Ue.element,Je.element,Dt);function Mi(){hi(ce);const d=new URL(location.href);d.searchParams.delete("walk"),d.searchParams.set("from","home"),location.assign(d)}function bi(){ce.revision!==ei&&(ei=ce.revision,hi(ce))}function hs(d){return Ke||_e.isOpen||!d?!1:(d.run(),bi(),!0)}function Wt(){nt=!nt}Sa().element.hidden=!0;const ke=xa(Ye,_e.open,()=>hs(di(ce)),()=>!1);ke.bindActionButton(Je.element);Le.addEventListener("click",()=>{Wt(),Le.blur()});window.addEventListener("keydown",d=>{d.repeat||d.metaKey||d.ctrlKey||d.altKey||_e.isOpen||lt.showingLibrary||d.target instanceof HTMLElement&&d.target.closest('#debug-panel, input, select, textarea, [contenteditable="true"]')||d.code===Gt()&&(d.preventDefault(),Et="keyboard",Wt())});const lt=ya(we,ke.release),Pt=ga(()=>{}),us=wa(Ye);Pa(mi,ke.release);Ta(Ye,()=>{_e.legend.update(rt,Ye),us.refresh()},ke.release);const Nt=document.querySelector("#park-time");Nt.replaceChildren(...fi.map(d=>new Option(ls[d],d)));Nt.value=ce.time;Nt.addEventListener("change",()=>{const d=fi.find(t=>t===Nt.value);d&&Ca(ce,d)});for(const d of["#park-weather","#map-variant"])document.querySelector(d).closest("label").hidden=!0;const it=(d,t)=>{d.textContent!==t&&(d.textContent=t)},ti=(d,t,o)=>{d.style.left=`${Math.round(t)}px`,d.style.top=`${Math.round(o)}px`};try{let d=function(){const{element:S}=Je;if(S.classList.toggle("is-docked",st.matches),st.matches||S.hidden){S.style.left=S.style.top="";return}const{maya:_,owner:Z}=ce,$=parseFloat(getComputedStyle(we).getPropertyValue("--hud-unit"))||1,z=c.screen(_.x,_.y+.35,_.z),ee=nt?40:105*$,N=S.offsetWidth,G=c.screen(Z.x,.8,Z.z),D=Y=>Y>0?z.x+ee+N<we.clientWidth-12:z.x-ee-N>12;(Math.hypot(_.x-Z.x,_.z-Z.z)<2&&Math.sign(G.x-z.x)===M&&Math.abs(G.x-z.x)>20||!D(M))&&D(-M)&&(M=-M);const E=M>0?z.x+ee:z.x-ee-N,k=z.y-S.offsetHeight/2;ti(S,Math.max(12,Math.min(we.clientWidth-N-12,E)),Math.max(70*$,Math.min(we.clientHeight-150*$,k)))},t=function(){it(fs,String(ce.treats)),it(ds,String(ce.stashes.length)),it(Ce,ce.tip.text),Ce.toggleAttribute("data-shown",ce.tip.left>0);const S=di(ce);Je.element.hidden=!S;const _=Qt(Pt.action,rt);S&&Je.update(S.name,_a(Ye,"action"),_,{mode:"tap",kind:S.kind}),d(),it(Le.firstElementChild,nt?"К Майе":"Вся квартира");const Z=Qt(Pt.hints==="off"?"auto":Pt.hints,rt),$=Z==="gamepad"?"△":vi(Gt());if(it(Le.lastElementChild,$),Le.toggleAttribute("data-touch",Z==="touch"||Pt.hints==="off"),Ue.element.hidden=ce.speech.left<=0,ce.speech.left>0){Ue.update(ce.speech.text);const z=c.ownerScreen(),ee=Ue.element.offsetWidth/2,N=Math.max(12,Math.min(we.clientWidth-ee*2-12,z.x-ee)),G=Math.max(56,Math.min(we.clientHeight-60,z.y-Ue.element.offsetHeight));ti(Ue.element,N,G);const D=Ce.offsetLeft-Ce.offsetWidth/2;N<D+Ce.offsetWidth+8&&N+ee*2>D-8&&G<Ce.offsetTop+Ce.offsetHeight+4&&G+Ue.element.offsetHeight>Ce.offsetTop-4&&Ce.removeAttribute("data-shown")}},o=function(S){if(requestAnimationFrame(o),A){u=S;return}const _=(()=>{try{return[...navigator.getGamepads()].find(E=>E?.connected&&E.mapping==="standard")}catch{return}})(),Z=E=>!!_?.buttons[E]?.pressed&&!f[E],$=_e.isOpen;if(lt.showingLibrary||_e.pad(Z),!$&&!_e.isOpen&&!lt.showingLibrary&&!Ke&&document.hasFocus()&&Z(3)&&(Et="gamepad",Wt()),f=Array.from({length:16},(E,k)=>!!_?.buttons[k]?.pressed),_e.isOpen||lt.showingLibrary||Ke){u=S,h.restart(S);return}if(!h.due(S))return;const z=Math.max(.001,Math.min((S-u)/1e3,.1));u=S,ke.poll();const ee=ke.gamepadStatus(),N=ke.activeDevice();N&&(Et=N),rt=Ra(N,Et,st.matches,ee.connected);const G=ke.read(),D=Math.ceil(z*60-.01);let I=!1;for(let E=0;E<D&&!I;E++)I=Da(ce,G,z/D);bi(),c.render(ce,(S-_e.pausedFor)/1e3,z,nt),t(),h.count(S,()=>c.stats().drawCalls),I&&(Ke=!0,Dt.querySelector("b").textContent="Идём гулять…",Dt.hidden=!1,Mi())};const c=rs(we,mi,ce.time);let u=performance.now(),f=[],M=1;const h=Ea(()=>{u=performance.now()});let A=!1;c.prepare(ce).catch(S=>console.warn("Не удалось заранее подготовить квартиру",S)).finally(()=>{Ke=!1,Dt.hidden=!0,ce.tip.left<=0&&Aa(ce,st.matches?"Возьми вкусняшку и спрячь её где хочешь.":"Дома. Можно спрятать вкусняшки на потом.",6)}),requestAnimationFrame(o)}catch(d){const t=document.querySelector("#error");t.hidden=!1,t.textContent="Не удалось запустить 3D. Откройте страницу в браузере с поддержкой WebGL 2.",console.error(d)}
