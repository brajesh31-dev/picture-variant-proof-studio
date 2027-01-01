import {test} from "node:test";
import assert from "node:assert/strict";
import {choose,presets} from "../site/model.mjs";
test("independent descending interval oracle",()=>{
  let count=0;
  for(const study of ["orbit","steps"])for(const small of [400,480,600])
    for(const medium of [700,840,1000])for(let w=0;w<=1200;w++){
      const band=w>=medium+1?["wide",960,420]:w>=small+1?["middle",600,400]:["narrow",320,420];
      assert.deepEqual(choose(w,{study,small,medium}),{
        variant:band[0],file:study+"-"+band[0]+".svg",dimensions:band.slice(1)
      });
      count++;
    }
  assert.equal(count,21618);
});
test("boundaries and invalid state",()=>{
  for(const s of Object.values(presets)){
    assert.equal(choose(s.small,s).variant,"narrow");
    assert.equal(choose(s.small+0.1,s).variant,"middle");
    assert.equal(choose(s.medium,s).variant,"middle");
    assert.equal(choose(s.medium+0.1,s).variant,"wide");
  }
  assert.equal(choose(-1,presets.orbit),null);
  assert.equal(choose(Infinity,presets.orbit),null);
  assert.equal(choose(300,{...presets.orbit,study:"unknown"}),null);
  assert.equal(choose(300,{...presets.orbit,small:1000}),null);
});
