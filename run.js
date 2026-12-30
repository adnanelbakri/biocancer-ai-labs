'use strict';
const fs = require('node:fs');
const path = require('node:path');
const Discovery = require('./src/investigate.js');
const Models = require('./src/research-models.js');
const scenarios = require('./data/scenarios.json');

function runSuite(mix=80, target=50) {
  const cases={};
  for (const [locale, records] of Object.entries(scenarios)) {
    cases[locale] = records.map(h => Discovery.run(h, mix, target));
  }
  return {
    notice:'Synthetic educational research demonstration. No patient data, live model, clinical use or quantum hardware.',
    website:'https://www.biocancer.ai/developers/',
    mix,target,
    cases,
    additional_models:{
      spatial_permutation:Models.space(),
      population_denominator:Models.population(),
      external_domain_shift:Models.shift()
    }
  };
}
if (require.main === module) {
  const [mix='80',target='50',output='examples/v4-reference.json'] = process.argv.slice(2);
  const r=runSuite(Number(mix),Number(target));
  fs.mkdirSync(path.dirname(output),{recursive:true});
  fs.writeFileSync(output,JSON.stringify(r,null,2)+'\n');
  console.log(`Generated ${Object.values(r.cases).flat().length} localized synthetic reports; ${output}`);
}
module.exports={runSuite};
