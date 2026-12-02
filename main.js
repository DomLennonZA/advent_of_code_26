const assert = require('node:assert');
const path = {
    "r": 0,
    "o": 1,
    "y": 2,
    "g": 3,
    "b": 4,
    "v": 5
}

function calc(input, start = 'r') {
    if (input.length === 0) {
        return 0;
    }

    let result = 0;
    let dest = input[0];
    result = path[dest] - path[start];
    // loop
    if (result <= 0) {
        result += 6;
    }
    input = input.substring(1);
    if (input.length > 0) {
        result += calc(input, dest);
    }

    return result;
}

assert.strictEqual(calc('r'), 6);
assert.strictEqual(calc('o'), 1);
assert.strictEqual(calc('og'), 3);
assert.strictEqual(calc('obbvb'), 16);
assert.strictEqual(calc('roygbv'), 11);
assert.strictEqual(calc('vbgyor'), 30);
assert.strictEqual(calc('vvvvvv'), 35);
console.log("PASSED");

console.log("result: ", calc('vobroyyyrrvyyyyyorvbyrobrvyyvryybyvyrrvvbovorvvobvbvyvyryrvbyyyyvyvbyvrovoobvvvyooyrvbyrvyoyooyyyvobryyrbyrybyobyvboryvrobyyvoooyyvvvoorovrbryrroryyrroyyyybovbovboorvovvrbvrybryyvbyoovrybrryvryvyrbyvybvovrorbrvyvyvbvyrrybyvvbrbrvryyybyobbvyryorvooybvrvybyyyryvbbrbyvvyryrvbovrrbobyrbrbvbvyrobyyvyrorbrbbybvbyobrbyryvyyyrovyvrrrvvyboyrbvyrvbryrrrrbbrvbrvyrryrorrbyyrroovybryvvbyobyyyyboyrvvyooboooyyybbbyyyvobyrrbrorrrrrryoyvbyvbyrvrvrvyoyvvvyvbyvbyorrvvybyyvbyvoryrvbrvrbvvbovrbrvoybbbvovboovyrvrvobyvoorybyvybbyyvryryvyryrrvorbyrobrvbvyybyvyryvvyvyvrybyrybbyyorbvryrbyrbyyorbvvyrvyyvyvyryrvorrorvyrrvyrrbvvvvrovyoyoybrryrbrryyryrbvyvbyyyvybrroyyoyrrborroyyrbrovvvroboybvryryvvobbvbvyovorvrbyvvyyvyvoobroyyyvyovyyrbobvyrooroyvyvbyoboovyyvrbvyvyyrryroybrybooybbyyvyvyoyybvryybvobobyyoryyryrryyoooorrvvbyybyyobyvvrrorrvyboorrooyovyyvyybrvryyvobborrroboyvyvvrrvrorbroryyrvyyrybyryvrryoryoybyyybrbvyryryvbrbovrovrvyroorobyvvvooybyvrvrbyrbyvbvybvrbroyrvvrbyrryrrbrrvyrvyryyyvrroyvbryovvvvoryrryobyorrybyrbryrbyryyyoryvovvorrrvvyryrovvoyyoorrvyyoybrvyvrvyyrorbyvvovrvryryb'));