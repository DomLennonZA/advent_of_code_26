const assert = require('node:assert');
const path = {
    "r": 0,
    "o": 1,
    "y": 2,
    "g": 3,
    "b": 4,
    "v": 5
}
const keys = ['r', 'o', 'y', 'g', 'b', 'v'];

function loop(i, max = 6) {
    if (i <= 0)
        return i += max;

    return i;
}

function calc(input, start = 'r') {
    let result = 0;
    let dest = input[0];
    result = loop(path[dest] - path[start]);
    input = input.substring(1);
    if (input.length > 0) {
        result += calc(input, dest);
    }

    return result;
}

function maxDistance(input, start = 'r') {
    const count = Object.fromEntries(keys.map(c => [c, 0]));
    for (const c of input) count[c]++;
    let pos = keys.indexOf(start), result = 0, remaining = input.length;
    while (remaining > 0) {
        let d = 0;
        while (count[keys[(pos - d + 6) % 6]] === 0) d++;
        pos = (pos - d + 6) % 6;
        result += 6 - d;
        count[keys[pos]]--;
        remaining--;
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
console.log("result2: ", maxDistance('vobroyyyrrvyyyyyorvbyrobrvyyvryybyvyrrvvbovorvvobvbvyvyryrvbyyyyvyvbyvrovoobvvvyooyrvbyrvyoyooyyyvobryyrbyrybyobyvboryvrobyyvoooyyvvvoorovrbryrroryyrroyyyybovbovboorvovvrbvrybryyvbyoovrybrryvryvyrbyvybvovrorbrvyvyvbvyrrybyvvbrbrvryyybyobbvyryorvooybvrvybyyyryvbbrbyvvyryrvbovrrbobyrbrbvbvyrobyyvyrorbrbbybvbyobrbyryvyyyrovyvrrrvvyboyrbvyrvbryrrrrbbrvbrvyrryrorrbyyrroovybryvvbyobyyyyboyrvvyooboooyyybbbyyyvobyrrbrorrrrrryoyvbyvbyrvrvrvyoyvvvyvbyvbyorrvvybyyvbyvoryrvbrvrbvvbovrbrvoybbbvovboovyrvrvobyvoorybyvybbyyvryryvyryrrvorbyrobrvbvyybyvyryvvyvyvrybyrybbyyorbvryrbyrbyyorbvvyrvyyvyvyryrvorrorvyrrvyrrbvvvvrovyoyoybrryrbrryyryrbvyvbyyyvybrroyyoyrrborroyyrbrovvvroboybvryryvvobbvbvyovorvrbyvvyyvyvoobroyyyvyovyyrbobvyrooroyvyvbyoboovyyvrbvyvyyrryroybrybooybbyyvyvyoyybvryybvobobyyoryyryrryyoooorrvvbyybyyobyvvrrorrvyboorrooyovyyvyybrvryyvobborrroboyvyvvrrvrorbroryyrvyyrybyryvrryoryoybyyybrbvyryryvbrbovrovrvyroorobyvvvooybyvrvrbyrbyvbvybvrbroyrvvrbyrryrrbrrvyrvyryyyvrroyvbryovvvvoryrryobyorrybyrbryrbyryyyoryvovvorrrvvyryrovvoyyoorrvyyoybrvyvrvyyrorbyvvovrvryryb'));