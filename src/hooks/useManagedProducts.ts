import { useCallback, useEffect, useMemo, useState } from "react";
import { products as catalogueProducts, type Product } from "@/data/products";
import { supabase } from "@/integrations/supabase/client";
type SiteProductRow = { id:string; name:string; price:number; original_price:number|null; image_url:string|null; gallery:unknown; category:string; brand:string|null; description:string|null; specifications:unknown; price_note:string|null; badge:string|null; in_stock:boolean; is_active:boolean };
const strings=(value:unknown):string[]=>Array.isArray(value)?value.filter((item):item is string=>typeof item==="string"):[];
export const useManagedProducts=()=>{
 const [overrides,setOverrides]=useState<SiteProductRow[]>([]);
 const [loading,setLoading]=useState(true);
 const refresh=useCallback(async()=>{const {data,error}=await supabase.from("site_products").select("*");if(!error&&data)setOverrides(data as SiteProductRow[]);setLoading(false);},[]);
 useEffect(()=>{let active=true;supabase.from("site_products").select("*").then(({data,error})=>{if(!active)return;if(!error&&data)setOverrides(data as SiteProductRow[]);setLoading(false);});return()=>{active=false;};},[]);
 const managedProducts=useMemo(()=>{
  const map=new Map(overrides.map(row=>[row.id,row]));const ids=new Set(catalogueProducts.map(p=>p.id));
  const base=catalogueProducts.map(product=>{const row=map.get(product.id);if(!row)return product;return {...product,name:row.name,price:Number(row.price||0),originalPrice:row.original_price==null?undefined:Number(row.original_price),image:row.image_url||product.image,gallery:strings(row.gallery).length?strings(row.gallery):product.gallery,category:row.category,brand:row.brand||product.brand,description:row.description||product.description,specifications:strings(row.specifications).length?strings(row.specifications):product.specifications,priceNote:row.price_note||undefined,badge:row.badge||undefined,inStock:row.in_stock,isActive:row.is_active} as Product&{isActive:boolean};}).filter(p=>(p as Product&{isActive?:boolean}).isActive!==false);
  const custom=overrides.filter(row=>!ids.has(row.id)&&row.is_active).map(row=>({id:row.id,name:row.name,price:Number(row.price||0),originalPrice:row.original_price==null?undefined:Number(row.original_price),image:row.image_url||"/placeholder.svg",gallery:strings(row.gallery),rating:0,reviews:0,badge:row.badge||undefined,inStock:row.in_stock,category:row.category,priceNote:row.price_note||undefined,brand:row.brand||undefined,description:row.description||undefined,specifications:strings(row.specifications)} as Product));
  return [...base,...custom];
 },[overrides]);
 return {products:managedProducts,loading,refresh};
};
