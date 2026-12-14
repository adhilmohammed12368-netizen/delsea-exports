// The first product opens by default. Reorder these entries or set visible to false.
// Replace "enquire" only when the export team has checked this lot.
export const labels = {
  enquire: ["Check availability", "咨询供应情况"],
  ready: ["Available now", "现货供应"],
  producing: ["In production", "正在生产"],
  limited: ["Limited stock", "库存有限"],
  upcoming: ["Upcoming season", "即将上市"],
} as const;
export type Item = {
  id:string; visible:boolean; status:keyof typeof labels; product:string;
  name:[string,string]; latin?:string; art:number;
  facts:[string,string,string,string][];
}
export const range: Item[] = [
  {
    id:"ribbonfish", visible:true, status:"enquire", product:"Ribbon Fish",
    name:["Ribbonfish","带鱼"], latin:"Lepturacanthus savala", art:0,
    facts:[
      ["Product form","产品形态","Whole round","整条"],
      ["Catch method","捕捞方式","Hook or net","钓捕或网捕"],
      ["Size grades","规格","100–200 g to 1,000 g+","100–200 克至 1,000 克以上"],
      ["Packing","包装","10 kg cartons","每箱 10 公斤"],
    ]
  },
  {
    id:"leatherjacket",visible:true,status:"enquire",product:"Leather Jacket",
    name:["Leatherjacket","马面鱼"], latin:"Aluterus monoceros",art:1,
    facts:[
      ["Product form","产品形态","Whole round or HGT","整条或去头、去内脏、去尾"],
      ["Size grades","规格","500–700 g to 1,500–2,000 g","500–700 克至 1,500–2,000 克"],
      ["Packing","包装","10 kg cartons","每箱 10 公斤"],
    ]
  },
  {
    id:"baby-octopus",visible:true,status:"enquire",product:"Octopus",
    name:["Baby octopus","小章鱼"], latin:"Amphioctopus membranaceus",art:2,
    facts:[
      ["Product form","产品形态","Whole cleaned","整只清洗"],
      ["Freezing","冷冻方式","Individually frozen (IF)","单体冷冻（IF）"],
      ["Grades","规格","10/20 · 20/40 · 40/60 · 60+","10/20 · 20/40 · 40/60 · 60+"],
      ["Glaze","包冰率","By agreement","按双方约定"],
    ]
  },
  {
    id:"thelly-shrimp",visible:true,status:"enquire",product:"Thelly Shrimp",
    name:["Thelly shrimp","小虾"],art:3,
    facts:[
      ["Product form","产品形态","Frozen whole","冷冻整虾"],
      ["Inner packs","内包装","20 × 400 g","20 × 400 克"],
      ["Packing","包装","8 kg cartons","每箱 8 公斤"],
    ]
  }
];
