// Each chamber has its own indexed mesh. Only the chamber in view is drawn.
function studio(canvas,buffer,img) {
 const gl=canvas.getContext('webgl2',{antialias:true,alpha:false,powerPreference:'low-power',preserveDrawingBuffer:true})
 if(!gl)throw Error('WebGL 2 unavailable')
 const pr=(i)=>{
  const h=gl.createProgram()
  for(const j of [i,i+1]){
   const a=gl.createShader(j===i?gl.VERTEX_SHADER:gl.FRAGMENT_SHADER)
   gl.shaderSource(a,vertexText[j]);gl.compileShader(a)
   if(!gl.getShaderParameter(a,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(a))
   gl.attachShader(h,a)
  }
  gl.linkProgram(h);if(!gl.getProgramParameter(h,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(h))
  const u={};for(const key of 'eye ck rt up fw elapsed drawAt riverShift tone age drift life accent hour touch pulses atlas refl'.split(' '))u[key]=gl.getUniformLocation(h,key)
  return{h,u}
 }
 const solid=pr(0),dust=pr(2),meshes=[]
 let off=0
 for(let k=0;k<5;k++){
  let [v,n]=new Uint32Array(buffer,off,2);off+=8
  const vao=gl.createVertexArray();gl.bindVertexArray(vao)
  gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Int16Array(buffer,off,v*11),gl.STATIC_DRAW);off+=22*v
  for(let q=0;q<3;q++){gl.enableVertexAttribArray(q);gl.vertexAttribPointer(q,q===2?3:4,gl.SHORT,false,22,q*8)}
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint32Array(buffer,off,n),gl.STATIC_DRAW);off+=4*n
  meshes.push({vao,n})
 }
 gl.bindVertexArray(null)
 // Keep each dimension below the WebGL2 minimum texture-size limit.
 let field=document.createElement('canvas');field.width=2560;field.height=2880
 for(let i=0;i<7;i++)field.getContext('2d').drawImage(img,0,720*i,1280,720,(i%2)*1280,Math.floor(i/2)*720,1280,720)
 const picture=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,picture);gl.texImage2D(gl.TEXTURE_2D,0,gl.R8,gl.RED,gl.UNSIGNED_BYTE,field)
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.generateMipmap(gl.TEXTURE_2D)
 const mirror=gl.createFramebuffer(),depth=gl.createRenderbuffer(),reflection=gl.createTexture()
 gl.bindFramebuffer(gl.FRAMEBUFFER,mirror);gl.bindRenderbuffer(gl.RENDERBUFFER,depth)
 gl.renderbufferStorage(gl.RENDERBUFFER,gl.DEPTH_COMPONENT16,512,320);gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.RENDERBUFFER,depth)
 gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,reflection);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,512,320,0,gl.RGBA,gl.UNSIGNED_BYTE,null)
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE)
 gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,reflection,0)
 gl.clearColor(.028,.042,.051,1);gl.enable(gl.DEPTH_TEST);gl.blendFunc(gl.ONE,gl.ONE)
 const {sin,cos,PI}=Math
 function draw(z,p,s){
  const [x,y,height,yaw,pitch,fov]=p,a=yaw*PI/180,e=pitch*PI/180,aspect=canvas.width/canvas.height
  const focal=1/Math.tan(fov*PI/360)*Math.min(1,aspect/1.17)
  const m=meshes[z]
  for(let pass=1;pass>=0;pass--){
   gl.bindFramebuffer(gl.FRAMEBUFFER,pass?mirror:null);gl.bindTexture(gl.TEXTURE_2D,pass?null:reflection)
   gl.viewport(0,0,pass?512:canvas.width,pass?320:canvas.height)
   gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT)
   for(let shader of [solid,dust]){
    if(pass&&shader===dust)continue
    const {h,u}=shader;gl.useProgram(h)
    gl.uniform4f(u.eye,x+32*z,y,height,s.t)
    gl.uniform4f(u.ck,canvas.width,aspect,focal,pass)
    gl.uniform3f(u.rt,cos(a),-sin(a),0)
    gl.uniform3f(u.up,-sin(a)*sin(e),-cos(a)*sin(e),cos(e))
    gl.uniform3f(u.fw,sin(a)*cos(e),cos(a)*cos(e),sin(e))
    for(let key of ['elapsed','drawAt','riverShift','tone','age','drift','life','accent','hour'])gl.uniform1f(u[key],s[key])
    gl.uniform1fv(u.pulses,s.pulses);gl.uniform2fv(u.touch,s.touch)
    if(shader===solid){
     gl.uniform1i(u.atlas,0);gl.uniform1i(u.refl,1)
     gl.bindVertexArray(m.vao);gl.drawElements(gl.TRIANGLES,m.n,gl.UNSIGNED_INT,0);gl.bindVertexArray(null)
    }else{
     gl.enable(gl.BLEND);gl.depthMask(false);gl.drawArrays(gl.POINTS,0,36500);gl.depthMask(true);gl.disable(gl.BLEND)
    }
   }
  }
 }
 return draw
}
