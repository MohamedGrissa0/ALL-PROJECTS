import React from 'react';
import delice from "../assets/98eb40167462683.Y3JvcCwxMDAzLDc4NSwxOTgsMA-removebg-preview.png";
import signal from "../assets/signal.png";
import s from "../assets/s.jpg";
import up from "../assets/7up.png";
import apla from "../assets/apla.jpg";
import safia from "../assets/avatar.png";
import benyeder from "../assets/benyedder-removebg-preview.png";
import boga from "../assets/boga.png";
import viva from "../assets/boisson-gazeuse.jpg";
import cafebondin from "../assets/cafebondin-removebg-preview.png";
import coca from "../assets/coca.png";
import croustina from "../assets/croustina-removebg-preview (1).png";
import dari from "../assets/diari.png";
import donia from "../assets/donia.jpg";
import mira from "../assets/mira.png";
import aziza from "../assets/aziza.png";
import crest from "../assets/crest.png";
import monoprix from "../assets/monoprix.png"
import sigadent from "../assets/sigadent.jpg"
import va from "../assets/va.png"
import tijen from "../assets/tijen.jpg"
import cristaline from "../assets/cristaline.png"
import colgate from "../assets/aa.png"
import falfoul from "../assets/falfoul.jpg"
import fanta from "../assets/fanta.png"
import forza from "../assets/forza.png"
import fourat from "../assets/fourat.jpg"
import frero from "../assets/frero.jpg"
import fromy from "../assets/fromy.jpg"
import gaucho from "../assets/gaucho.jpg"
import sabrine from "../assets/sabrine.jpg"
import geant from "../assets/geant.png"
import marwa from "../assets/marwa.jpg"
import palma from "../assets/palma-removebg-preview.png"
import kaiser from "../assets/kaiser.jpg"
import kif from "../assets/kif.png"
import kinder from "../assets/kinder.png"
import kitkat from "../assets/kitkat.jpg"
import londor from "../assets/landor-removebg-preview.png"
import lapatisserie from "../assets/lapatisserie.jpg"
import lays from "../assets/lays.jpg"
import lbm from "../assets/lbm.png"
import dima from "../assets/dima-removebg-preview.png"
import lepidor from "../assets/lepi-dor.jpg"
import carrefour from "../assets/carefour.png"
import garci from "../assets/logo-garci.png"
import meliti from "../assets/logo-melliti_1.jpg"
import maestro from "../assets/maestro.jpg"
import major from "../assets/major.jpg"
import maxwel from "../assets/maxwel.jpg"
import mg from "../assets/mg.jpg"
import moulin from "../assets/moulin.png"
import natilait from "../assets/natilait.png"
import nescafe from "../assets/nescafr.webp"
import nestle from "../assets/nestle.jpg"
import nutella from "../assets/nutella.png"
import orangina from "../assets/orangina.png"
import pepsi from "../assets/pepsi.png"
import president from "../assets/president (2).png"
import prince from "../assets/prince.png"
import raw3a from "../assets/raw3a.jpg"
import redbull from "../assets/redbull.jpg"
import said from "../assets/said.png"
import sanabel from "../assets/sanabel.jpg"
import schwepes from "../assets/schwepes.png"
import shark from "../assets/shark.jpg"
import smartchef from "../assets/smartchef.jpg"
import spiga from "../assets/spiga.webp"
import sprite from "../assets/sprite.jpg"
import start from "../assets/start.jpg"
import still from "../assets/stil-removebg-preview.png"
import street from "../assets/street.png"
import thelja from "../assets/thelja.jpg"
import tom from "../assets/tom__1_-modified-removebg-preview.png"
import tuc from "../assets/tuc.png"
import momento from "../assets/momento.jpg"
import duo from "../assets/duo.jpg"
import vanoise from "../assets/vanoise.png"
import warda from "../assets/warda-removebg-preview.png"
import xplose from "../assets/xplose-removebg-preview.png"
import yab from "../assets/yab.png"
import golden from "../assets/golden.png"
import spipa from "../assets/spipa.jpg"
import oh from "../assets/oh.jpg"
import tropico from "../assets/tropico.png"
import closeup from "../assets/closeup.webp"
import atar from "../assets/3atar.png"
import oktor from "../assets/oktor.jpg"
import vivag from "../assets/vivag.jpg"


const products = [
  { name: "معجون الاسنان", imgSrc: [s, signal, crest, va, colgate, sigadent] ,imgSrc1:[closeup]},
  { name: "الحليب و مشتقاته", imgSrc: [fromy, still, president, delice, kaiser], imgSrc1: [londor, natilait,street,yab] },
  { name: "المياه", imgSrc: [safia, cristaline, sabrine, marwa, garci, meliti,oktor] , imgSrc1 : [fourat , palma,mira,tijen,dima ] },
  { name: "المشروبات الغازية والعصائر", imgSrc: [up, sprite, apla, boga, coca, fanta, schwepes, orangina, pepsi, redbull, shark , oh , tropico], imgSrc1: [viva, raw3a,vivag] },
  { name: "الحلويات", imgSrc: [croustina,said, xplose, tom, momento, duo, start, tuc, falfoul, frero, gaucho, kinder, kitkat, lays, maestro, major, nutella], imgSrc1: [lbm,kif, donia,moulin , spipa] },
  { name: "قهوة", imgSrc: [ maxwel, nescafe],imgSrc1:[golden,cafebondin,benyeder,forza] },
  { name: "المعجنات", imgSrc: [dari, lepidor, spiga, warda], imgSrc1: [sanabel] },
  { name: "سوبر ماركت", imgSrc: [aziza, mg, , geant, carrefour, monoprix],imgSrc1:[atar] },
  { name: "متنوع", imgSrc: [nestle, said, , thelja, vanoise], imgSrc1: [smartchef,spipa,lapatisserie] },
];

export default function Products() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6 p-6 mt-5">
      {products.map((product, index) => (
        <div key={index} className="bg-gray-200 border-[1px] border-black rounded-lg shadow-lg py-6">
         <p className="lalezar-regular text-2xl  border-b-[1px] flex items-center justify-center border-black pb-2 mb-4 text-center text-black">
            {product.name}
          </p>
          <p className="lalezar-regular text-xl text-center text-red-500 md:text-3xl     mb-4">المقاطعة</p>
          {product.imgSrc && (
            <div className="flex flex-wrap items-center justify-center">
              {product.imgSrc.map((img, imgIndex) => (
                <div key={imgIndex} className="w-20 h-20  m-2">
                  <img
                    src={img}
                    alt={product.name}
                    className="rounded-full object-cover bg-white w-full h-full"
                  />
                </div>
              ))}
            </div>
          )}
<hr class="h-1 bg-white  "/>
<p className="lalezar-regular text-xl pt-4 text-center text-green-500   md:text-3xl ">البدائل</p>
          {product.imgSrc1 && (
            <div className="flex flex-wrap items-center justify-center mt-4">
              {product.imgSrc1.map((img, imgIndex) => (
                <div key={imgIndex} className="w-20 h-20 m-2">
                  <img
                    src={img}
                    alt={product.name}
                    className="rounded-full object-cover bg-white w-full h-full"
                  />
                </div>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
