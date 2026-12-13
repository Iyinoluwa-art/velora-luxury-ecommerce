/* =========================================================
   VELORA — PREMIUM LUXURY E-COMMERCE
   Main storefront interactions and product catalogue
   Currency reference: ₦1,500 = US$1 (configured, not live)
   ========================================================= */

"use strict";

const VELORA_CONFIG = {
    exchangeRate: 1500,
    cartKey: "velora_cart_v1",
    themeKey: "velora_theme_v1",
    currencyKey: "velora_currency_v1",
    defaultTheme: "ivory",
    defaultCurrency: "NGN"
};

const THEMES = {
    ivory: "Ivory & Champagne Gold",
    midnight: "Midnight Black & Gold",
    emerald: "Emerald Green & Cream",
    rose: "Rose & Cocoa",
    ocean: "Ocean Blue & Silver"
};

const PRODUCTS = [
    // Clothing (10)
    {id:"cl001",name:"The Sculpted Evening Dress",category:"Clothing",price:285000,tag:"Signature",image:"https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=900&q=85",description:"A refined evening silhouette with elegant tailoring and a timeless finish.",colours:["Black","Champagne"],sizes:["XS","S","M","L","XL"]},
    {id:"cl002",name:"Silk Satin Occasion Gown",category:"Clothing",price:320000,tag:"New",image:"https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=900&q=85",description:"Fluid satin styling for formal evenings and special occasions.",colours:["Ivory","Rose"],sizes:["XS","S","M","L","XL"]},
    {id:"cl003",name:"Tailored Luxe Blazer",category:"Clothing",price:195000,tag:"Essential",image:"https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=900&q=85",description:"A polished wardrobe staple with clean lines and a structured fit.",colours:["Black","Cream"],sizes:["S","M","L","XL"]},
    {id:"cl004",name:"Cashmere Blend Knit",category:"Clothing",price:145000,tag:"Premium",image:"https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=900&q=85",description:"Soft-touch knitwear made for elevated everyday dressing.",colours:["Cream","Camel"],sizes:["S","M","L","XL"]},
    {id:"cl005",name:"Modern Wide-Leg Trousers",category:"Clothing",price:125000,tag:"Essential",image:"https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=900&q=85",description:"Elegant wide-leg trousers with a versatile tailored profile.",colours:["Black","Stone"],sizes:["XS","S","M","L","XL"]},
    {id:"cl006",name:"Signature Linen Set",category:"Clothing",price:180000,tag:"Resort",image:"https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=900&q=85",description:"A coordinated linen-inspired look for relaxed luxury styling.",colours:["Sand","White"],sizes:["S","M","L","XL"]},
    {id:"cl007",name:"The Heritage Trench Coat",category:"Clothing",price:350000,tag:"Signature",image:"https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=900&q=85",description:"A classic outerwear statement with a refined modern attitude.",colours:["Camel","Black"],sizes:["S","M","L","XL"]},
    {id:"cl008",name:"Minimalist Column Skirt",category:"Clothing",price:110000,tag:"Essential",image:"https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=900&q=85",description:"A clean, versatile skirt designed to pair effortlessly.",colours:["Black","Ivory"],sizes:["XS","S","M","L"]},
    {id:"cl009",name:"Velora Statement Blouse",category:"Clothing",price:98000,tag:"New",image:"https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=900&q=85",description:"A statement blouse with delicate details and elegant drape.",colours:["Cream","Rose"],sizes:["XS","S","M","L","XL"]},
    {id:"cl010",name:"Luxury Knit Polo",category:"Clothing",price:85000,tag:"Essential",image:"https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=900&q=85",description:"A refined knit polo for smart casual occasions.",colours:["Navy","Cream"],sizes:["S","M","L","XL"]},

    // Handbags (10)
    {id:"hb001",name:"Aurelia Structured Tote",category:"Handbags",price:490000,tag:"Signature",image:"https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=900&q=85",description:"A structured everyday tote with a timeless luxury-inspired profile.",colours:["Black","Tan"],sizes:["One Size"]},
    {id:"hb002",name:"Mini Evening Clutch",category:"Handbags",price:185000,tag:"Evening",image:"https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=900&q=85",description:"A compact clutch designed to finish evening looks beautifully.",colours:["Gold","Black"],sizes:["One Size"]},
    {id:"hb003",name:"The Crescent Shoulder Bag",category:"Handbags",price:295000,tag:"New",image:"https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=900&q=85",description:"A sculptural shoulder bag with a sleek curved silhouette.",colours:["Cocoa","Cream"],sizes:["One Size"]},
    {id:"hb004",name:"Luxe Everyday Satchel",category:"Handbags",price:365000,tag:"Essential",image:"https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=900&q=85",description:"A versatile satchel with a polished, spacious design.",colours:["Black","Tan"],sizes:["One Size"]},
    {id:"hb005",name:"Pearl Detail Top Handle",category:"Handbags",price:420000,tag:"Statement",image:"https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=900&q=85",description:"A sophisticated top-handle bag with subtle statement detailing.",colours:["Ivory","Black"],sizes:["One Size"]},
    {id:"hb006",name:"Weekend Travel Holdall",category:"Handbags",price:550000,tag:"Travel",image:"https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=900&q=85",description:"A spacious travel companion with understated luxury styling.",colours:["Brown","Black"],sizes:["One Size"]},
    {id:"hb007",name:"Soft Leather Hobo",category:"Handbags",price:310000,tag:"Essential",image:"https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=900&q=85",description:"A relaxed, softly shaped bag for daily elegance.",colours:["Cocoa","Black"],sizes:["One Size"]},
    {id:"hb008",name:"Velora Box Bag",category:"Handbags",price:390000,tag:"Signature",image:"https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=900&q=85",description:"A clean geometric bag that adds structure to any outfit.",colours:["Cream","Gold"],sizes:["One Size"]},
    {id:"hb009",name:"Chain Accent Crossbody",category:"Handbags",price:225000,tag:"New",image:"https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=900&q=85",description:"A compact crossbody with a refined chain accent.",colours:["Black","Rose"],sizes:["One Size"]},
    {id:"hb010",name:"The Grand Shopper",category:"Handbags",price:275000,tag:"Essential",image:"https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=900&q=85",description:"A roomy shopper designed for practical, elevated everyday use.",colours:["Tan","Navy"],sizes:["One Size"]},

    // Shoes (10)
    {id:"sh001",name:"Sculpted Leather Pumps",category:"Shoes",price:245000,tag:"Signature",image:"https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=900&q=85",description:"A sleek pump with a refined silhouette for formal styling.",colours:["Black","Nude"],sizes:["36","37","38","39","40","41"]},
    {id:"sh002",name:"City Luxe Sneakers",category:"Shoes",price:185000,tag:"Essential",image:"https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=900&q=85",description:"Contemporary everyday sneakers with a clean premium look.",colours:["White","Black"],sizes:["36","37","38","39","40","41","42"]},
    {id:"sh003",name:"Evening Strappy Heels",category:"Shoes",price:215000,tag:"Evening",image:"https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=900&q=85",description:"Elegant strappy heels for celebrations and special events.",colours:["Gold","Black"],sizes:["36","37","38","39","40"]},
    {id:"sh004",name:"Classic Leather Loafers",category:"Shoes",price:195000,tag:"Essential",image:"https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=900&q=85",description:"A timeless loafer with smart, understated styling.",colours:["Brown","Black"],sizes:["38","39","40","41","42","43"]},
    {id:"sh005",name:"Satin Occasion Sandals",category:"Shoes",price:175000,tag:"New",image:"https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=900&q=85",description:"Dress sandals with a graceful finish for special occasions.",colours:["Rose","Black"],sizes:["36","37","38","39","40"]},
    {id:"sh006",name:"Modern Ankle Boots",category:"Shoes",price:265000,tag:"Seasonal",image:"https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=900&q=85",description:"Versatile ankle boots with a contemporary profile.",colours:["Black","Cocoa"],sizes:["36","37","38","39","40","41"]},
    {id:"sh007",name:"Minimalist Ballet Flats",category:"Shoes",price:135000,tag:"Essential",image:"https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=900&q=85",description:"Lightweight flats for understated everyday elegance.",colours:["Cream","Black"],sizes:["36","37","38","39","40"]},
    {id:"sh008",name:"Velora Court Sneakers",category:"Shoes",price:205000,tag:"Premium",image:"https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=85",description:"A refined court-inspired sneaker with modern styling.",colours:["White","Navy"],sizes:["36","37","38","39","40","41","42"]},
    {id:"sh009",name:"Crystal Accent Heels",category:"Shoes",price:285000,tag:"Statement",image:"https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=900&q=85",description:"A striking occasion heel with sparkling accent details.",colours:["Silver","Black"],sizes:["36","37","38","39","40"]},
    {id:"sh010",name:"Weekend Luxe Slides",category:"Shoes",price:95000,tag:"Resort",image:"https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=900&q=85",description:"Relaxed slides with a clean luxury-inspired finish.",colours:["Cream","Black"],sizes:["36","37","38","39","40","41"]},