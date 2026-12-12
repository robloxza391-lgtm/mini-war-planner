// Explicit historical conflict from data-report.json.
const reportedSizeConflicts={"Air Base":[[17,13],[10,10]]};

function snapshotFootprint(building){
 const match=building.stats?.Size?.match(/^(\d+(?:\.\d+)?)\s*[x×]\s*(\d+(?:\.\d+)?)(?:\s+studs)?$/i);
 return match?match.slice(1).map(Number):null;
}

function snapshotFootprintDifference(building){
 if(building.provisionalFootprint||Object.hasOwn(reportedSizeConflicts,building.name))return null;
 const size=snapshotFootprint(building);
 if(size&&(building.w!==size[0]||building.h!==size[1]))return size;
 return null;
}

function footprintStatus(building){
 if(building.provisionalFootprint)return 'provisional';
 if(Object.hasOwn(reportedSizeConflicts,building.name))return 'conflict';
 const size=snapshotFootprint(building);
 if(!size)return 'missing';
 return building.w===size[0]&&building.h===size[1]?'listed':'conflict';
}
