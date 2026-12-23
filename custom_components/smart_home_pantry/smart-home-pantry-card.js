// Creato da domoticafacile.it

const SHP_I18N = {
  it: {
    title: "\ud83d\udce6 Smart Home Pantry",
    stat_total: "Totali",
    stat_expiring: "In scadenza",
    stat_expired: "Scaduti",
    next_expiry: "\u23f3 Prossima scadenza: ",
    today_paren: " (oggi)",
    in_days_paren: " ({n} giorni)",
    no_name: "Senza nome",
    no_expiry: "Nessuna scadenza",
    none_f: "Nessuna",
    days: "giorni",
    expires_today: "Scade oggi!",
    expires_in: "Scade tra {n} giorni",
    expires_on: "Scade il ",
    expired_since: "Scaduto da {n} giorni",
    empty: "\ud83e\uded9 La dispensa e' vuota.<br>Tocca <b>Aggiungi</b> per scansionare un prodotto.",
    empty_short: "La dispensa e' vuota, niente da rimuovere.",
    expired_one: "1 prodotto scaduto",
    expired_many: "{n} prodotti scaduti",
    btn_add: "\ud83d\udcf7 Aggiungi",
    btn_take: "\ud83d\udce4 Preleva",
    btn_remove: "\u2796 Rimuovi",
    btn_refresh: "\ud83d\udd04 Aggiorna",
    btn_clear: "\ud83d\uddd1\ufe0f Svuota",
    modal_add: "\ud83d\udcf7 Aggiungi prodotto",
    modal_edit: "\u270f\ufe0f Modifica lotto",
    modal_remove: "\u2796 Rimozione manuale",
    lbl_barcode: "Codice a barre",
    lbl_name: "Nome prodotto",
    lbl_quantity: "Quantita'",
    lbl_expiry: "Data di scadenza",
    cancel: "Annulla",
    save: "Salva",
    remove: "Rimuovi",
    fefo_note: "I pezzi vengono tolti dal lotto che scade prima (FEFO).",
    remove_lot_hint: "(0 = rimuovi lotto)",
    available: "Disponibili: ",
    first_expiry: " \u00b7 prima scadenza: ",
    no_barcode_item: "Questo prodotto non ha codice a barre: non rimovibile da qui.",
    searching: "\ud83d\udd0e Cerco il prodotto...",
    ask_name: "Inserisci un nome per il prodotto.",
    ask_qty_remove: "Quanti pezzi vuoi rimuovere?",
    detected: "Prodotto rilevato: ",
    removed_n: "Rimossi {n} pezzi",
    added_n: "Aggiunti {n} pezzi",
    confirm_clear: "Digita SVUOTA per confermare",
    confirm_clear_word: "SVUOTA",
    confirm_remove_lot: "Rimuovere completamente questo lotto di ",
    confirm_remove_item: "Rimuovere {n} pezzi di {name} dalla dispensa?",
    pantry_cleared: "Dispensa svuotata",
    pantry_updated: "Dispensa aggiornata",
    lot_updated: "Lotto aggiornato",
    expired_cleared: "Prodotti scaduti rimossi",
    err_update: "Errore durante l'aggiornamento",
    err_clear: "Errore durante lo svuotamento",
    err_add: "Errore durante l'aggiunta",
    err_edit: "Errore durante la modifica",
    err_remove: "Errore durante la rimozione",
    err_remove_expired: "Errore durante la rimozione dei prodotti scaduti.",
    err_download: "Non e' stato possibile scaricare il file.",
    scan_insecure: "La fotocamera non e' disponibile perche' stai usando una connessione non sicura (http).\n\nPer usare la fotocamera dal browser serve HTTPS. Se stai usando l'app Home Assistant, aggiorna l'app per usare lo scanner nativo.\n\nInserisci il codice a barre a mano:",
    scan_denied: "Permesso fotocamera negato.\n\nVai nelle impostazioni del browser/app e consenti l'accesso alla fotocamera, oppure inserisci il codice a mano:",
    scan_nolib: "Impossibile caricare lo scanner (libreria non raggiungibile).\n\nInserisci il codice a barre a mano:",
    scan_generic: "Scanner non disponibile.\n\nInserisci il codice a barre a mano:",
    scan_manual: "Inserisci il codice a barre manualmente:",
    scan_app_title: "Scanner codice a barre",
    scan_app_desc: "Inquadra il codice a barre del prodotto",
    scan_alternative_manual: "Inserisci manualmente",
    btn_add_plain: "Aggiungi",
    refreshing: "\u23f3 Aggiorno...",
    confirm_remove_expired: "Rimuovere {items} dalla dispensa?\n\nL'operazione non e' reversibile: se ti serve la lista, scaricala prima in Excel.",
    btn_manual: "\u270f\ufe0f Aggiungi manualmente",
    modal_manual: "\u270f\ufe0f Aggiungi manualmente",
    name_placeholder: "Es. Latte parzialmente scremato",
    not_found_hint: " (non trovato, scrivilo tu)",
    today: "Oggi",
    tomorrow: "Domani",
    tomorrow_paren: " (domani)",
    entity_not_found: "Entita' non trovata",
    lbl_location: "Posizione",
    loc_none: "Nessuna",
    loc_pantry: "Dispensa",
    loc_fridge: "Frigo",
    loc_freezer: "Freezer",
    lbl_package: "Formato confezione",
    package_placeholder: "es. 700",
    unit_g: "g",
    unit_ml: "ml",
    unit_l: "L",
    nutrition_title: "Valori nutrizionali dispensa",
    nutrition_per_100: "per 100 g/ml",
    nutrition_per_package: "Per confezione",
    nutrition_group_total: "Totale",
    nutrition_missing: "Dati nutrizionali non disponibili",
    nutrition_package_missing: "Formato confezione mancante",
    nutrition_water: "Acqua",
    nutrition_water_zero: "Acqua: valori a zero per definizione",
    nutrition_coverage_partial: "Calcolato da {covered} di {total} lotti ({missing} senza dati)",
    nutrition_coverage_full: "Calcolato su tutti i {total} lotti",
    nutrition_water_value: "Acqua: {liters} L",
    nutrition_water_partial: " ({missing} lotti senza formato)",
    nutrition_col_nutrient: "Nutriente",
    nutrition_col_total: "Totale",
    nutrition_calories: "Calorie",
    nutrition_protein: "Proteine",
    nutrition_carbs: "Carboidrati",
    nutrition_fat: "Grassi",
    nutrition_saturated_fat: "Grassi saturi",
    nutrition_sugars: "Zuccheri",
    nutrition_fiber: "Fibre",
    nutrition_salt: "Sale",
    nutrition_coverage_short: "{lots}/{total} lotti",
    nutrition_details: "Dettagli",
    btn_edit_nutrition: "\u270f\ufe0f Modifica nutrienti",
    modal_nutrition: "\u270f\ufe0f Valori nutrizionali",
    nutrition_hint: "Valori per 100 g/ml. Lascia vuoto un campo se non disponibile.",
    nutrition_manual_badge: "Manuale",
    btn_reset_nutrition: "Ripristina da OFF",
    confirm_reset_nutrition: "Ripristinare i valori nutrizionali da Open Food Facts?",
    nutrition_saved: "Valori nutrizionali aggiornati",
    nutrition_reset: "Valori nutrizionali ripristinati da Open Food Facts",
    nutrition_at_least_one: "Inserisci almeno un valore numerico.",
    nutrition_missing_list: "Mancano: {list}",
    nutrition_fill: "Compila",
    nutrition_field_missing: "mancante",
    nutrition_satfat_invalid: "I grassi saturi non possono superare i grassi totali.",
    nutrition_extras_section: "Altri nutrienti",
    projection_title: "Disponibilita nel tempo",
    projection_show: "Mostra",
    projection_hide: "Nascondi",
    projection_subtitle: "Proiezione mensile su 18 mesi da {month}",
    projection_calories: "Calorie disponibili",
    projection_water: "Acqua disponibile",
    projection_partial: "Dati parziali: alcuni lotti senza valori nutrizionali o formato non sono inclusi.",
    err_nutrition: "Errore durante l'aggiornamento dei valori nutrizionali",
    support: "\u2615 Sostieni il progetto"
  },
  en: {
    title: "\ud83d\udce6 Smart Home Pantry",
    stat_total: "Total",
    stat_expiring: "Expiring",
    stat_expired: "Expired",
    next_expiry: "\u23f3 Next expiry: ",
    today_paren: " (today)",
    in_days_paren: " ({n} days)",
    no_name: "No name",
    no_expiry: "No expiry date",
    none_f: "None",
    days: "days",
    expires_today: "Expires today!",
    expires_in: "Expires in {n} days",
    expires_on: "Expires on ",
    expired_since: "Expired {n} days ago",
    empty: "\ud83e\uded9 The pantry is empty.<br>Tap <b>Add</b> to scan a product.",
    empty_short: "The pantry is empty, nothing to remove.",
    expired_one: "1 expired product",
    expired_many: "{n} expired products",
    btn_add: "\ud83d\udcf7 Add",
    btn_take: "\ud83d\udce4 Take out",
    btn_remove: "\u2796 Remove",
    btn_refresh: "\ud83d\udd04 Refresh",
    btn_clear: "\ud83d\uddd1\ufe0f Empty",
    modal_add: "\ud83d\udcf7 Add product",
    modal_edit: "\u270f\ufe0f Edit lot",
    modal_remove: "\u2796 Manual removal",
    lbl_barcode: "Barcode",
    lbl_name: "Product name",
    lbl_quantity: "Quantity",
    lbl_expiry: "Expiry date",
    cancel: "Cancel",
    save: "Save",
    remove: "Remove",
    fefo_note: "Items are taken from the lot expiring first (FEFO).",
    remove_lot_hint: "(0 = remove lot)",
    available: "Available: ",
    first_expiry: " \u00b7 first expiry: ",
    no_barcode_item: "This product has no barcode: cannot be removed from here.",
    searching: "\ud83d\udd0e Looking up product...",
    ask_name: "Enter a name for the product.",
    ask_qty_remove: "How many items do you want to remove?",
    detected: "Product detected: ",
    removed_n: "Removed {n} items",
    added_n: "Added {n} items",
    confirm_clear: "Type EMPTY to confirm",
    confirm_clear_word: "EMPTY",
    confirm_remove_lot: "Completely remove this lot of ",
    confirm_remove_item: "Remove {n} items of {name} from the pantry?",
    pantry_cleared: "Pantry emptied",
    pantry_updated: "Pantry updated",
    lot_updated: "Lot updated",
    expired_cleared: "Expired products removed",
    err_update: "Error while refreshing",
    err_clear: "Error while emptying",
    err_add: "Error while adding",
    err_edit: "Error while editing",
    err_remove: "Error while removing",
    err_remove_expired: "Error while removing expired products.",
    err_download: "Could not download the file.",
    scan_insecure: "The camera is not available because you are using an insecure connection (http).\n\nBrowser camera access requires HTTPS. If you are using the Home Assistant app, update it to use the native scanner.\n\nEnter the barcode manually:",
    scan_denied: "Camera permission denied.\n\nGo to your browser/app settings and allow camera access, or enter the barcode manually:",
    scan_nolib: "Could not load the scanner (library unreachable).\n\nEnter the barcode manually:",
    scan_generic: "Scanner not available.\n\nEnter the barcode manually:",
    scan_manual: "Enter the barcode manually:",
    scan_app_title: "Barcode scanner",
    scan_app_desc: "Point the camera at the product barcode",
    scan_alternative_manual: "Enter manually",
    btn_add_plain: "Add",
    refreshing: "\u23f3 Refreshing...",
    confirm_remove_expired: "Remove {items} from the pantry?\n\nThis cannot be undone: if you need the list, download it to Excel first.",
    btn_manual: "\u270f\ufe0f Add manually",
    modal_manual: "\u270f\ufe0f Add manually",
    name_placeholder: "e.g. Semi-skimmed milk",
    not_found_hint: " (not found, type it yourself)",
    today: "Today",
    tomorrow: "Tomorrow",
    tomorrow_paren: " (tomorrow)",
    entity_not_found: "Entity not found",
    lbl_location: "Location",
    loc_none: "None",
    loc_pantry: "Pantry",
    loc_fridge: "Fridge",
    loc_freezer: "Freezer",
    lbl_package: "Package size",
    package_placeholder: "e.g. 700",
    unit_g: "g",
    unit_ml: "ml",
    unit_l: "L",
    nutrition_title: "Pantry nutrition",
    nutrition_per_100: "per 100 g/ml",
    nutrition_per_package: "Per package",
    nutrition_group_total: "Total",
    nutrition_missing: "Nutrition data not available",
    nutrition_package_missing: "Package size missing",
    nutrition_water: "Water",
    nutrition_water_zero: "Water: zero by definition",
    nutrition_coverage_partial: "Calculated from {covered} of {total} lots ({missing} without data)",
    nutrition_coverage_full: "Calculated for all {total} lots",
    nutrition_water_value: "Water: {liters} L",
    nutrition_water_partial: " ({missing} lots without package size)",
    nutrition_col_nutrient: "Nutrient",
    nutrition_col_total: "Total",
    nutrition_calories: "Calories",
    nutrition_protein: "Protein",
    nutrition_carbs: "Carbohydrates",
    nutrition_fat: "Fat",
    nutrition_saturated_fat: "Saturated fat",
    nutrition_sugars: "Sugars",
    nutrition_fiber: "Fiber",
    nutrition_salt: "Salt",
    nutrition_coverage_short: "{lots}/{total} lots",
    nutrition_details: "Details",
    btn_edit_nutrition: "\u270f\ufe0f Edit nutrients",
    modal_nutrition: "\u270f\ufe0f Nutrition values",
    nutrition_hint: "Values per 100 g/ml. Leave a field empty if unavailable.",
    nutrition_manual_badge: "Manual",
    btn_reset_nutrition: "Reset from OFF",
    confirm_reset_nutrition: "Restore nutrition values from Open Food Facts?",
    nutrition_saved: "Nutrition values updated",
    nutrition_reset: "Nutrition values restored from Open Food Facts",
    nutrition_at_least_one: "Enter at least one numeric value.",
    nutrition_missing_list: "Missing: {list}",
    nutrition_fill: "Fill in",
    nutrition_field_missing: "missing",
    nutrition_satfat_invalid: "Saturated fat cannot exceed total fat.",
    nutrition_extras_section: "Other nutrients",
    projection_title: "Availability over time",
    projection_show: "Show",
    projection_hide: "Hide",
    projection_subtitle: "18-month monthly projection from {month}",
    projection_calories: "Calories available",
    projection_water: "Water available",
    projection_partial: "Partial data: some lots without nutrition values or package size are not included.",
    err_nutrition: "Error updating nutrition values",
    support: "\u2615 Support the project"
  }
};

const SHP_THEME = {
  text: "var(--primary-text-color, #1c1c1c)",
  secondaryText: "var(--secondary-text-color, #666)",
  cardBg: "var(--card-background-color, #fff)",
  secBg: "var(--secondary-background-color, #f5f5f5)",
  divider: "var(--divider-color, #d8dee9)",
  accent: "var(--accent-color, var(--frost-green, #88c0d0))",
  accent2: "var(--frost-cadet-blue, var(--accent-color, #81a1c1))",
  info: "var(--info-color, var(--frost-steel-blue, #5e81ac))",
  water: "var(--energy-water-color, var(--frost-sky-blue, #5e81ac))",
  success: "var(--success-color, var(--aurora-green, #a3be8c))",
  warning: "var(--warning-color, var(--aurora-orange, #d08770))",
  error: "var(--error-color, var(--aurora-red, #bf616a))",
  polarDark: "var(--polar-dark-gray, #2e3440)",
  polarBright: "var(--polar-bright-gray, #3b4252)",
  polarRiver: "var(--polar-river-gray, #434c5e)",
  snowLight: "var(--snow-light, #eceff4)",
  snowDark: "var(--snow-dark, #d8dee9)",
  cardRadius: "var(--ha-card-border-radius, 6px)",
  cardShadow: "var(--ha-card-box-shadow, 0 1px 3px rgba(0,0,0,.12))",
  tint(color, pct){
    return "color-mix(in srgb, "+color+" "+pct+"%, "+this.cardBg+")";
  }
};

class SmartHomePantryCard extends HTMLElement {

  _lang(){
    const h=this._hass;
    let l=(this.config&&this.config.language)||(h&&h.language)||(h&&h.locale&&h.locale.language)||"en";
    l=String(l||"en").toLowerCase().split("-")[0];
    return (SHP_I18N[l]?l:"en");
  }

  _t(key, vars){
    const l=this._lang();
    const dict=SHP_I18N[l]||SHP_I18N.en;
    let s=(dict[key]!=null)?dict[key]:(SHP_I18N.en[key]!=null?SHP_I18N.en[key]:key);
    if(vars){ for(const k in vars){ s=s.split("{"+k+"}").join(String(vars[k])); } }
    return s;
  }

  _num(v){
    if(v===null || v===undefined || v==="") return null;
    const n=Number(v);
    return Number.isFinite(n) ? n : null;
  }

  _fmtNum(v, digits){
    const n=this._num(v);
    if(n===null) return "\u2014";
    const d=(digits===undefined)?0:digits;
    return n.toLocaleString(undefined,{maximumFractionDigits:d});
  }

  _macroText(n){
    if(!n) return "";
    const parts=[];
    const kcal=this._num(n.kcal);
    const protein=this._num(n.protein);
    const carbs=this._num(n.carbs);
    const fat=this._num(n.fat);
    if(kcal!==null) parts.push(this._fmtNum(kcal)+" kcal");
    if(protein!==null) parts.push("P "+this._fmtNum(protein)+" g");
    if(carbs!==null) parts.push("C "+this._fmtNum(carbs)+" g");
    if(fat!==null) parts.push("F "+this._fmtNum(fat)+" g");
    return parts.join(" \u00b7 ");
  }

  _nutritionComplete(n){
    if(!n) return false;
    return ["kcal","protein","carbs","fat"].every(k=>this._num(n[k])!==null);
  }

  _extraNutrientKeys(){
    return ["saturated_fat","sugars","fiber","salt"];
  }

  _extraMissingKeys(n){
    const keys=this._extraNutrientKeys();
    if(!n) return keys.slice();
    return keys.filter(k=>{
      const v=this._num(n[k]);
      if(v===null) return true;
      if(k==="saturated_fat"){
        const fat=this._num(n.fat);
        if(fat!==null && v>fat+0.01) return true;
      }
      return false;
    });
  }

  _packageInfo(lot){
    if(!lot) return null;
    const size=this._num(lot.package_size);
    const unit=String(lot.package_unit||"");
    if(size===null || size<=0 || (unit!=="g" && unit!=="ml")) return null;
    return {size:size, unit:unit};
  }

  _scaledMacroText(n, factor){
    if(!n) return "";
    const scaled={
      kcal:this._num(n.kcal)!==null ? this._num(n.kcal)*factor : null,
      protein:this._num(n.protein)!==null ? this._num(n.protein)*factor : null,
      carbs:this._num(n.carbs)!==null ? this._num(n.carbs)*factor : null,
      fat:this._num(n.fat)!==null ? this._num(n.fat)*factor : null,
    };
    return this._macroText(scaled);
  }

  _groupWaterLiters(lots){
    let liters=0;
    let missing=0;
    (lots||[]).forEach(l=>{
      if(!l || !l.is_water) return;
      const p=this._packageInfo(l);
      const qty=Number(l.quantity||0);
      if(p) liters += p.size*qty/1000;
      else missing += 1;
    });
    return {liters:liters, missing:missing};
  }

  _monthLocale(){
    return this._lang()==="it" ? "it-IT" : "en-US";
  }

  _monthLabel(bucket, shortYear){
    const d=new Date(bucket.year, bucket.month, 1);
    if(shortYear){
      return d.toLocaleDateString(this._monthLocale(),{month:"short"})+" "+String(bucket.year).slice(2);
    }
    return d.toLocaleDateString(this._monthLocale(),{month:"short",year:"numeric"});
  }

  _projectionBuckets(products){
    const now=new Date();
    const buckets=[];
    for(let i=0;i<18;i++){
      const d=new Date(now.getFullYear(), now.getMonth()+i, 1);
      buckets.push({
        key:d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0"),
        year:d.getFullYear(),
        month:d.getMonth(),
        kcal:0,
        water:0
      });
    }
    const startKey=buckets[0].key;
    const lots=[];
    let totalLots=0, missingNutrition=0, missingWater=0;
    (products||[]).forEach(p=>{
      const qty=Number(p.quantity||0);
      if(qty<=0) return;
      const exp=p.expiry_date ? String(p.expiry_date).slice(0,7) : null;
      if(exp && exp<startKey) return;
      totalLots++;
      const pkg=this._packageInfo(p);
      const n=p.nutrition;
      const hasKcal=!!(pkg && n && this._nutritionComplete(n));
      if(!hasKcal && !p.is_water) missingNutrition++;
      let kcal=0, water=0;
      if(pkg){
        const factor=pkg.size/100*qty;
        if(hasKcal){
          const k=this._num(n.kcal);
          if(k!==null) kcal=Math.max(0,k*factor);
        }
        if(p.is_water) water=Math.max(0,pkg.size*qty/1000);
      } else if(p.is_water){
        missingWater++;
      }
      if(hasKcal || p.is_water) lots.push({exp:exp, kcal:kcal, water:water});
    });
    buckets.forEach(b=>{
      lots.forEach(l=>{
        if(!l.exp || l.exp>=b.key){
          b.kcal+=l.kcal;
          b.water+=l.water;
        }
      });
    });
    return {buckets:buckets, totalLots:totalLots, missingNutrition:missingNutrition, missingWater:missingWater};
  }

  _svgEl(tag, attrs){
    const el=document.createElementNS("http://www.w3.org/2000/svg", tag);
    if(attrs){
      for(const k in attrs){
        if(attrs[k]!=null) el.setAttribute(k, String(attrs[k]));
      }
    }
    return el;
  }

  _appendProjectionChart(parent, buckets, valueKey, color, label, fmtValue, primaryText, secondaryText){
    const header=this._el("div",{display:"flex",justifyContent:"space-between",alignItems:"center",gap:"8px",marginTop:"10px",fontSize:"12px",fontWeight:"700",color:primaryText});
    header.appendChild(this._el("div",{},{text:label}));
    const readout=this._el("div",{fontWeight:"700",color:color,whiteSpace:"nowrap"},{text:""});
    header.appendChild(readout);
    parent.appendChild(header);

    const W=320, H=112, padL=44, padR=8, padT=8, padB=20;
    const plotW=W-padL-padR, plotH=H-padT-padB;
    const vals=buckets.map(b=>Number(b[valueKey]||0));
    const max=Math.max.apply(null, [0].concat(vals));
    const scaleMax=max>0 ? max : 1;
    const n=buckets.length;
    const colW=plotW/n;
    const x=i=>padL+(i+0.5)*colW;
    const y=v=>padT+plotH*(1-Math.max(0,Math.min(v,scaleMax))/scaleMax);

    const svg=this._svgEl("svg",{viewBox:"0 0 "+W+" "+H,style:"display:block;width:100%;height:auto;overflow:visible","aria-label":label});

    const baseline=this._svgEl("line",{x1:padL,y1:padT+plotH,x2:padL+plotW,y2:padT+plotH,"stroke-width":"1"});
    baseline.style.stroke=secondaryText;
    baseline.style.opacity="0.25";
    svg.appendChild(baseline);

    let step="";
    vals.forEach((v,i)=>{
      const px=x(i).toFixed(1), py=y(v).toFixed(1);
      if(i===0){
        step+="M "+px+" "+py;
      } else {
        const prevY=y(vals[i-1]).toFixed(1);
        step+=" L "+px+" "+prevY+" L "+px+" "+py;
      }
    });
    const area=step+" L "+x(n-1).toFixed(1)+" "+y(0).toFixed(1)+" L "+x(0).toFixed(1)+" "+y(0).toFixed(1)+" Z";
    svg.appendChild(this._svgEl("path",{d:area,fill:color,"fill-opacity":"0.12",stroke:"none"}));
    svg.appendChild(this._svgEl("path",{d:step,fill:"none",stroke:color,"stroke-width":"2","stroke-linejoin":"round","stroke-linecap":"round"}));

    const maxLbl=this._svgEl("text",{x:padL-4,y:padT+4,"text-anchor":"end"});
    maxLbl.style.fill=secondaryText; maxLbl.style.fontSize="8px";
    maxLbl.textContent=fmtValue(max);
    svg.appendChild(maxLbl);
    const zeroLbl=this._svgEl("text",{x:padL-4,y:padT+plotH+3,"text-anchor":"end"});
    zeroLbl.style.fill=secondaryText; zeroLbl.style.fontSize="8px";
    zeroLbl.textContent="0";
    svg.appendChild(zeroLbl);

    const ticks=[0, Math.floor((n-1)/3), Math.floor(2*(n-1)/3), n-1];
    Array.from(new Set(ticks)).forEach(i=>{
      const t=this._svgEl("text",{x:x(i).toFixed(1),y:H-6,"text-anchor":i===0?"start":(i===n-1?"end":"middle")});
      t.style.fill=secondaryText; t.style.fontSize="8px";
      t.textContent=this._monthLabel(buckets[i], true);
      svg.appendChild(t);
    });

    const marker=this._svgEl("circle",{r:"3",fill:color,"stroke-width":"1"});
    marker.style.stroke=SHP_THEME.cardBg;
    marker.style.pointerEvents="none";
    svg.appendChild(marker);

    const update=idx=>{
      readout.textContent=this._monthLabel(buckets[idx])+" · "+fmtValue(vals[idx]);
      marker.setAttribute("cx", x(idx).toFixed(1));
      marker.setAttribute("cy", y(vals[idx]).toFixed(1));
    };
    update(0);

    buckets.forEach((b,i)=>{
      const r=this._svgEl("rect",{x:(padL+i*colW).toFixed(1),y:padT,width:colW.toFixed(1),height:plotH,fill:"transparent","pointer-events":"all"});
      r.style.cursor="pointer";
      const title=this._svgEl("title");
      title.textContent=this._monthLabel(b)+" — "+fmtValue(vals[i]);
      r.appendChild(title);
      const ev=()=>update(i);
      r.addEventListener("mouseenter",ev);
      r.addEventListener("click",ev);
      r.addEventListener("touchstart",ev,{passive:true});
      svg.appendChild(r);
    });
    parent.appendChild(svg);
  }

  _normalizePackageInput(value, unit){
    const n=this._num(String(value||"").replace(",","."));
    if(n===null || n<=0) return null;
    const u=String(unit||"").toLowerCase();
    if(u==="g") return {size:n, unit:"g"};
    if(u==="ml") return {size:n, unit:"ml"};
    if(u==="l") return {size:n*1000, unit:"ml"};
    return null;
  }

  setConfig(config){ this.config = config; }

  _settings(stateObj){
    const backend = (stateObj && stateObj.attributes && stateObj.attributes.settings) || {};
    const cfg = this.config || {};
    const pick = (key, fallback) => {
      if (cfg[key] != null) return cfg[key];
      if (backend[key] != null) return backend[key];
      return fallback;
    };
    return {
      daysBefore: Number(pick("days_before", 7)),
      daysCritical: Number(pick("days_critical", 2)),
      dateFormat: String(pick("date_format", "dd/mm/yyyy")),
      nextExpiryWithin: Number(pick("next_expiry_within", 30)),
      expiredWithin: Number(pick("expired_within", 30)),
      sortOrder: String(pick("sort_order", "expiry")),
      locations: (function(){ const v=pick("locations",null); return Array.isArray(v)?v.filter(x=>x&&String(x).trim()):[]; })(),
    };
  }

  _fmtDate(iso, fmt, days){
    if(!iso) return "\u2014";
    const p = iso.split("-");
    if(p.length !== 3) return iso;
    const [y, m, d] = p;
    if(fmt === "yyyy-mm-dd") return iso;
    if(fmt === "mm/dd/yyyy") return m + "/" + d + "/" + y;
    if(fmt === "relative"){
      if(days === null || days === undefined) return d + "/" + m + "/" + y;
      if(days < 0) return this._t("expired_since",{n:Math.abs(days)});
      if(days === 0) return this._t("today");
      if(days === 1) return this._t("tomorrow");
      return this._t("expires_in",{n:days});
    }
    return d + "/" + m + "/" + y;
  }

  _s(el, styles){ for (const k in styles){ el.style[k] = styles[k]; } return el; }

  _el(tag, styles, opts){
    const e = document.createElement(tag);
    if (styles) this._s(e, styles);
    if (opts){
      if (opts.text != null) e.textContent = opts.text;
      if (opts.html != null) e.innerHTML = opts.html;
      if (opts.id) e.id = opts.id;
      if (opts.attrs) for (const a in opts.attrs) e.setAttribute(a, opts.attrs[a]);
      if (opts.on) for (const ev in opts.on) e.addEventListener(ev, opts.on[ev]);
    }
    return e;
  }

  _categoryEmoji(name){
    const n = (name || "").toLowerCase();
    const map = [
      [/latte|yogurt|formagg|mozzarell|burro|panna|ricotta/, "\ud83e\udd5b"],
      [/uov[ao]/, "\ud83e\udd5a"],
      [/pane|pang|toast|cracker|fett|brioche|croissant/, "\ud83c\udf5e"],
      [/past[ao]|spaghett|penne|maccheron|riso|farro|orzo/, "\ud83c\udf5d"],
      [/pizza/, "\ud83c\udf55"],
      [/pomodor|passata|sugo|salsa/, "\ud83c\udf45"],
      [/mel[ae]|pere|frutt|banan|arance|fragol|uva|kiwi|pesch/, "\ud83c\udf4e"],
      [/insalat|verdur|zucchin|carot|spinac|broccol|lattug/, "\ud83e\udd6c"],
      [/patat/, "\ud83e\udd54"],
      [/carne|manzo|pollo|tacchino|salsicc|wurst|prosciutt|salam|bresaol/, "\ud83c\udf56"],
      [/pesce|tonno|salmon|merluzz|gamber|acciug|sgombr/, "\ud83d\udc1f"],
      [/acqua|succo|bibit|coca|aranciat|the|caff|birra|vino/, "\ud83e\udd64"],
      [/cioccolat|biscott|merend|snack|caramell|dolc|torta|budino/, "\ud83c\udf6b"],
      [/oli[ao]|aceto/, "\ud83e\uded2"],
      [/zucchero|farina|sale|lievit|spezie/, "\ud83e\uddc2"],
      [/surgel|gelato/, "\ud83e\uddca"],
      [/detersiv|sapone|pulizi|carta|deterg/, "\ud83e\uddf4"],
    ];
    for (const [re, emo] of map){ if (re.test(n)) return emo; }
    return "\ud83d\udce6";
  }

  connectedCallback(){
    if(super.connectedCallback) super.connectedCallback();
    this._scheduleDateRefresh();
  }

  disconnectedCallback(){
    if(this._dateTimer){ clearTimeout(this._dateTimer); this._dateTimer=null; }
    if(super.disconnectedCallback) super.disconnectedCallback();
  }

  _scheduleDateRefresh(){
    if(this._dateTimer) clearTimeout(this._dateTimer);
    const now=new Date();
    const next=new Date(now.getFullYear(), now.getMonth(), now.getDate()+1, 0, 0, 5);
    const ms=Math.max(1000, next.getTime()-now.getTime());
    this._dateTimer=setTimeout(()=>{
      this._dateTimer=null;
      this._render(true);
      this._scheduleDateRefresh();
    }, ms);
  }

  set hass(hass){ this._hass = hass; this._render(false); }

  _render(force){
    const hass = this._hass;
    if(!hass) return;
    const entity = (this.config && this.config.entity) || "sensor.smart_home_pantry";
    const stateObj = hass.states[entity];

    if(!this.card){
      this.card = document.createElement("ha-card");
      this.card.style.overflow = "hidden";
      this.content = document.createElement("div");
      this.card.appendChild(this.content);
      this.appendChild(this.card);
    }

    if(!stateObj){
      this.content.textContent = this._t("entity_not_found");
      this._lastRenderHash = null;
      return;
    }

    const products = stateObj.attributes && stateObj.attributes.products || [];
    const S = this._settings(stateObj);
    this._lastSettings = S;
    const todayKey = new Date().toDateString();

    const renderHash = JSON.stringify([todayKey, stateObj.state, stateObj.attributes.unique_products, products, S, stateObj.attributes.nutrition_totals, stateObj.attributes.nutrition_coverage, stateObj.attributes.nutrition_extras, stateObj.attributes.nutrition_extras_coverage, stateObj.attributes.water_liters, stateObj.attributes.water_coverage, !!this._nutritionExpanded, !!this._projectionExpanded]);
    if(!force && renderHash === this._lastRenderHash) return;
    this._lastRenderHash = renderHash;

    const today = new Date(); today.setHours(0,0,0,0);
    const daysTo = (s)=>{ if(!s) return null; const d=new Date(s+"T00:00:00"); if(isNaN(d)) return null; return Math.round((d-today)/86400000); };

    const RED=SHP_THEME.error, ORANGE=SHP_THEME.warning, GREEN=SHP_THEME.success, BLUE=SHP_THEME.water;
    const primaryText=SHP_THEME.text;
    const secondaryText=SHP_THEME.secondaryText;
    const cardBg=SHP_THEME.cardBg;
    const secBg=SHP_THEME.secBg;
    const divider=SHP_THEME.divider;

    let expiredCount=0, expiringCount=0;
    products.forEach(p=>{
      const dd=daysTo(p.expiry_date);
      if(dd===null) return;
      if(dd<0){
        expiredCount+=Number(p.quantity||0);
      } else if(dd<=S.daysBefore){
        expiringCount+=Number(p.quantity||0);
      }
    });
    const totalQty = Number(stateObj.state) || 0;

    let nextExpiry=null, nextExpiryDays=null;
    products.forEach(p=>{
      const dd=daysTo(p.expiry_date);
      if(dd===null||dd<0) return;
      if(nextExpiry===null||p.expiry_date<nextExpiry){ nextExpiry=p.expiry_date; nextExpiryDays=dd; }
    });
    if(nextExpiry!==null && nextExpiryDays > S.nextExpiryWithin){ nextExpiry=null; nextExpiryDays=null; }

    this.content.textContent = "";
    this._s(this.content, {fontFamily:"var(--paper-font-body1_-_font-family,inherit)"});

    const hero = this._el("div", {background:"linear-gradient(135deg,"+SHP_THEME.polarDark+" 0%,"+SHP_THEME.polarRiver+" 100%)", color:SHP_THEME.snowLight, padding:"18px 18px 22px", borderBottom:"3px solid "+SHP_THEME.accent, borderRadius:SHP_THEME.cardRadius+" "+SHP_THEME.cardRadius+" 0 0"});

    const h2 = this._el("h2", {margin:"0 0 14px", fontSize:"20px", fontWeight:"700", display:"flex", alignItems:"center", gap:"8px"}, {text:this._t("title")});
    hero.appendChild(h2);
    const stats = this._el("div", {display:"flex", gap:"10px"});
    const mkStat=(n,l,bg)=>{
      const s=this._el("div",{flex:"1", background:bg, borderRadius:SHP_THEME.cardRadius, padding:"12px 8px", textAlign:"center"});
      s.appendChild(this._el("div",{fontSize:"30px",fontWeight:"800",lineHeight:"1"},{text:String(n)}));
      s.appendChild(this._el("div",{fontSize:"11px",opacity:".9",marginTop:"4px",textTransform:"uppercase",letterSpacing:".4px"},{text:l}));
      return s;
    };
    const heroTile="color-mix(in srgb,"+SHP_THEME.snowLight+" 14%,transparent)";
    stats.appendChild(mkStat(totalQty,this._t("stat_total"),heroTile));
    stats.appendChild(mkStat(expiringCount,this._t("stat_expiring"), expiringCount>0?"color-mix(in srgb,"+SHP_THEME.warning+" 38%,transparent)":heroTile));
    stats.appendChild(mkStat(expiredCount,this._t("stat_expired"), expiredCount>0?"color-mix(in srgb,"+SHP_THEME.error+" 42%,transparent)":heroTile));
    hero.appendChild(stats);

    if(nextExpiry){
      const dd = nextExpiryDays;
      let testo;
      if(S.dateFormat === "relative"){

        testo = this._t("next_expiry") + this._fmtDate(nextExpiry, "relative", dd).toLowerCase();
      } else {
        let when="";
        if(dd===0) when=this._t("today_paren");
        else if(dd===1) when=this._t("tomorrow_paren");
        else if(dd>1) when=this._t("in_days_paren",{n:dd});
        testo = this._t("next_expiry") + this._fmtDate(nextExpiry, S.dateFormat, dd) + when;
      }
      const nextRow=this._el("div",{
        marginTop:"12px",
        padding:"8px 12px",
        background:"color-mix(in srgb,"+SHP_THEME.snowLight+" 12%,transparent)",
        borderRadius:SHP_THEME.cardRadius,
        fontSize:"13px",
        display:"flex",
        alignItems:"center",
        gap:"6px"
      },{text:testo});
      hero.appendChild(nextRow);
    }

    if(expiredCount > 0){
      const expRow=this._el("div",{
        marginTop:"8px",
        padding:"8px 12px",
        background:"color-mix(in srgb,"+SHP_THEME.error+" 35%,transparent)",
        borderRadius:SHP_THEME.cardRadius,
        fontSize:"13px",
        display:"flex",
        alignItems:"center",
        flexWrap:"wrap",
        gap:"8px"
      });
      const label = expiredCount === 1
        ? this._t("expired_one")
        : this._t("expired_many",{n:expiredCount});
      expRow.appendChild(this._el("div",{flex:"1",minWidth:"120px",fontWeight:"600"},{text:"\u26d4 "+label}));

      const miniBtn=(text,bg)=>this._el("button",{
        padding:"5px 10px",
        border:"none",
        borderRadius:SHP_THEME.cardRadius,
        fontSize:"12px",
        fontWeight:"700",
        cursor:"pointer",
        color:SHP_THEME.snowLight,
        background:bg,
        flex:"0 0 auto"
      },{text:text});

      const btnXlsx=miniBtn("\ud83d\udcca Excel","color-mix(in srgb,"+SHP_THEME.snowLight+" 24%,transparent)");
      btnXlsx.addEventListener("click",()=>this._downloadExpired(btnXlsx));
      expRow.appendChild(btnXlsx);

      const btnClear=miniBtn("\ud83e\uddf9 Azzera","color-mix(in srgb,"+SHP_THEME.polarDark+" 40%,transparent)");
      btnClear.addEventListener("click",()=>this._clearExpired(expiredCount, btnClear));
      expRow.appendChild(btnClear);

      hero.appendChild(expRow);
    }

    this.content.appendChild(hero);

    const body = this._el("div", {padding:"14px"});
    this.content.appendChild(body);

    const totals = stateObj.attributes.nutrition_totals || {};
    const cov = stateObj.attributes.nutrition_coverage || {};
    const waterLiters = this._num(stateObj.attributes.water_liters) || 0;
    const waterCov = stateObj.attributes.water_coverage || {};
    if(Number(cov.total_lots || 0) > 0 || Number(waterCov.water_lots || 0) > 0){
      const expanded=!!this._nutritionExpanded;
      const sum = this._el("div",{background:secBg,border:"1px solid "+divider,borderRadius:SHP_THEME.cardRadius,padding:"12px 14px",marginBottom:"12px"});
      const titleRow=this._el("div",{display:"flex",alignItems:"center",justifyContent:"space-between",gap:"8px",marginBottom:"6px",cursor:"pointer",userSelect:"none"});
      titleRow.appendChild(this._el("div",{fontSize:"13px",fontWeight:"800",color:primaryText},{text:"\ud83d\udcca "+this._t("nutrition_title")}));
      titleRow.appendChild(this._el("div",{fontSize:"11px",fontWeight:"600",color:BLUE,whiteSpace:"nowrap"},{text:this._t("nutrition_details")+" "+(expanded?"\u25be":"\u25b8")}));
      titleRow.addEventListener("click",()=>{ this._nutritionExpanded=!this._nutritionExpanded; this._render(true); });
      sum.appendChild(titleRow);
      const table = this._el("table",{width:"100%",borderCollapse:"collapse",fontSize:"13px",marginTop:"2px"});
      const thead = this._el("thead");
      const headRow = this._el("tr");
      const thStyleLeft = {textAlign:"left",padding:"4px 6px",fontSize:"10px",textTransform:"uppercase",letterSpacing:".4px",color:secondaryText,fontWeight:"700",borderBottom:"1px solid "+divider};
      const thStyleRight = {textAlign:"right",padding:"4px 6px",fontSize:"10px",textTransform:"uppercase",letterSpacing:".4px",color:secondaryText,fontWeight:"700",borderBottom:"1px solid "+divider};
      headRow.appendChild(this._el("th",thStyleLeft,{text:this._t("nutrition_col_nutrient")}));
      headRow.appendChild(this._el("th",thStyleRight,{text:this._t("nutrition_col_total")}));
      thead.appendChild(headRow);
      table.appendChild(thead);
      const tbody = this._el("tbody");
      const addNutritionRow = (label, value, valueColor, coverageNote)=>{
        const row = this._el("tr");
        row.appendChild(this._el("td",{padding:"5px 6px",color:primaryText,fontWeight:"600",borderBottom:"1px solid "+divider},{text:label}));
        const valCell=this._el("td",{padding:"5px 6px",textAlign:"right",color:valueColor||primaryText,fontWeight:"700",borderBottom:"1px solid "+divider});
        valCell.appendChild(this._el("div",{},{text:value}));
        if(coverageNote){
          valCell.appendChild(this._el("div",{fontSize:"10px",fontWeight:"400",color:secondaryText},{text:coverageNote}));
        }
        row.appendChild(valCell);
        tbody.appendChild(row);
      };
      addNutritionRow(this._t("nutrition_calories"),this._fmtNum(totals.kcal)+" kcal");
      addNutritionRow(this._t("nutrition_protein"),this._fmtNum(totals.protein_g)+" g");
      addNutritionRow(this._t("nutrition_carbs"),this._fmtNum(totals.carbs_g)+" g");
      addNutritionRow(this._t("nutrition_fat"),this._fmtNum(totals.fat_g)+" g");
      if(expanded){
        const extras=stateObj.attributes.nutrition_extras || {};
        const extraCov=stateObj.attributes.nutrition_extras_coverage || {};
        const extraRows=[
          ["saturated_fat","nutrition_saturated_fat"],
          ["sugars","nutrition_sugars"],
          ["fiber","nutrition_fiber"],
          ["salt","nutrition_salt"]
        ];
        extraRows.forEach(([key,labelKey])=>{
          const ec=extraCov[key]||{};
          const lots=Number(ec.lots||0);
          const total=Number(ec.total_lots||0);
          const value=(lots>0 && extras[key]!=null) ? this._fmtNum(extras[key],0)+" g" : "\u2014";
          const note=total>0 ? this._t("nutrition_coverage_short",{lots:lots,total:total}) : "";
          addNutritionRow(this._t(labelKey),value,undefined,note);
        });
      }
      if(Number(waterCov.water_lots || 0) > 0){
        let waterValue = this._fmtNum(waterLiters,2)+" L";
        const waterMissing = Number(waterCov.missing_lots || 0);
        if(waterMissing > 0){
          waterValue += this._t("nutrition_water_partial",{missing:waterMissing});
        }
        addNutritionRow("\ud83d\udca7 "+this._t("nutrition_water"),waterValue,BLUE);
      }
      table.appendChild(tbody);
      sum.appendChild(table);
      if(Number(cov.total_lots || 0) > 0){
        let covText;
        if(Number(cov.missing_lots || 0) > 0){
          covText = "\u26a0\ufe0f "+this._t("nutrition_coverage_partial",{covered:Number(cov.lots||0),total:Number(cov.total_lots||0),missing:Number(cov.missing_lots||0)});
        } else {
          covText = "\u2705 "+this._t("nutrition_coverage_full",{total:Number(cov.total_lots||0)});
        }
        sum.appendChild(this._el("div",{fontSize:"11px",color:Number(cov.missing_lots||0)>0?ORANGE:secondaryText,marginTop:"6px"},{text:covText}));
      }
      body.appendChild(sum);
    }

    const projection=this._projectionBuckets(products);
    const projBuckets=projection.buckets;
    const hasProjection=projBuckets.some(b=>Number(b.kcal)>0 || Number(b.water)>0);
    if(products.length>0 && hasProjection){
      const pExpanded=!!this._projectionExpanded;
      const pSum=this._el("div",{background:secBg,border:"1px solid "+divider,borderRadius:SHP_THEME.cardRadius,padding:"12px 14px",marginBottom:"12px"});
      const pTitleRow=this._el("div",{display:"flex",alignItems:"center",justifyContent:"space-between",gap:"8px",cursor:"pointer",userSelect:"none"});
      pTitleRow.appendChild(this._el("div",{fontSize:"13px",fontWeight:"800",color:primaryText},{text:"\ud83d\udcc8 "+this._t("projection_title")}));
      pTitleRow.appendChild(this._el("div",{fontSize:"11px",fontWeight:"600",color:BLUE,whiteSpace:"nowrap"},{text:this._t(pExpanded?"projection_hide":"projection_show")+" "+(pExpanded?"\u25be":"\u25b8")}));
      pTitleRow.addEventListener("click",()=>{ this._projectionExpanded=!this._projectionExpanded; this._render(true); });
      pSum.appendChild(pTitleRow);
      if(pExpanded){
        pSum.appendChild(this._el("div",{fontSize:"11px",color:secondaryText,marginTop:"4px"},{text:this._t("projection_subtitle",{month:this._monthLabel(projBuckets[0])})}));
        if(projection.missingNutrition>0 || projection.missingWater>0){
          pSum.appendChild(this._el("div",{fontSize:"10px",color:ORANGE,marginTop:"3px"},{text:"\u26a0\ufe0f "+this._t("projection_partial")}));
        }
        this._appendProjectionChart(pSum,projBuckets,"kcal",ORANGE,"\ud83d\udd25 "+this._t("projection_calories"),v=>this._fmtNum(v)+" kcal",primaryText,secondaryText);
        this._appendProjectionChart(pSum,projBuckets,"water",BLUE,"\ud83d\udca7 "+this._t("projection_water"),v=>this._fmtNum(v,2)+" L",primaryText,secondaryText);
      }
      body.appendChild(pSum);
    }

    const grouped={};
    products.forEach(p=>{ const key=p.barcode||p.name; if(!grouped[key]) grouped[key]={name:p.name,total:0,lots:[]}; grouped[key].total+=Number(p.quantity||0); grouped[key].lots.push(p); });
    const groups=Object.values(grouped).filter(g=>g.total>0);

    const FAR = "9999-12-31";
    groups.forEach(g=>{
      let first = null;
      g.lots.forEach(l=>{
        if(!l.expiry_date) return;
        if(first === null || l.expiry_date < first) first = l.expiry_date;
      });
      g._next = first;
      g._nextDays = daysTo(first);
    });
    const byName = (a,b)=>String(a.name||"").localeCompare(String(b.name||""), "it", {sensitivity:"base"});
    const byExpiry = (a,b)=>{

      const cmp = (a._next || FAR).localeCompare(b._next || FAR);
      return cmp !== 0 ? cmp : byName(a,b);
    };
    const sorters = {

      expiry: byExpiry,

      expiry_valid: (a,b)=>{
        const aExp = a._nextDays !== null && a._nextDays < 0;
        const bExp = b._nextDays !== null && b._nextDays < 0;
        if(aExp !== bExp) return aExp ? 1 : -1;
        return byExpiry(a,b);
      },
      alphabetical: byName,

      quantity_asc: (a,b)=> (a.total - b.total) || byName(a,b),

      quantity_desc: (a,b)=> (b.total - a.total) || byName(a,b),
    };
    groups.sort(sorters[S.sortOrder] || sorters.expiry);

    if(groups.length===0){
      body.appendChild(this._el("div",{textAlign:"center",color:secondaryText,padding:"26px 10px",fontSize:"15px"},{html:this._t("empty")}));
    }

    groups.forEach(g=>{
      const grp=this._el("div",{background:cardBg,border:"1px solid "+divider,borderRadius:SHP_THEME.cardRadius,marginBottom:"10px",overflow:"hidden",boxShadow:SHP_THEME.cardShadow});
      const hd=this._el("div",{display:"flex",alignItems:"center",gap:"12px",padding:"12px 14px",background:secBg});
      hd.appendChild(this._el("div",{fontSize:"26px",width:"40px",height:"40px",display:"flex",alignItems:"center",justifyContent:"center",background:cardBg,border:"1px solid "+divider,borderRadius:SHP_THEME.cardRadius,flex:"0 0 auto"},{text:this._categoryEmoji(g.name)}));
      hd.appendChild(this._el("div",{fontWeight:"700",fontSize:"15px",color:primaryText,flex:"1",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"},{text:g.name||this._t("no_name")}));
      hd.appendChild(this._el("div",{fontSize:"13px",fontWeight:"800",color:primaryText,background:SHP_THEME.tint(BLUE,18),border:"1px solid "+BLUE,borderRadius:SHP_THEME.cardRadius,padding:"3px 10px",flex:"0 0 auto"},{text:String(g.total)}));
      grp.appendChild(hd);

      const nutWrap=this._el("div",{padding:"8px 14px 2px",fontSize:"11px",lineHeight:"1.4",color:secondaryText});
      const metaLot=g.lots.find(l=>l.nutrition) || g.lots[0] || {};
      const n=metaLot.nutrition;
      if(n){
        const macroP100=this._macroText(n);
        if(macroP100){
          nutWrap.appendChild(this._el("div",{color:primaryText,fontWeight:"600"},{text:"\ud83d\udd25 "+macroP100+" \u00b7 "+this._t("nutrition_per_100")}));
        }
        if(metaLot.nutrition_source==="manual"){
          nutWrap.appendChild(this._el("div",{color:ORANGE,fontWeight:"700"},{text:"\u270f\ufe0f "+this._t("nutrition_manual_badge")}));
        }
        if(!metaLot.is_water){
          const missingExtras=this._extraMissingKeys(n);
          if(missingExtras.length){
            const missRow=this._el("div",{display:"flex",alignItems:"center",flexWrap:"wrap",gap:"6px",marginTop:"3px",color:ORANGE,fontWeight:"700"});
            const missList=missingExtras.map(k=>this._t("nutrition_"+k)).join(", ");
            missRow.appendChild(this._el("span",{},{text:"\u26a0\ufe0f "+this._t("nutrition_missing_list",{list:missList})}));
            if(metaLot.barcode){
              const fillBtn=this._el("button",{border:"1px solid "+ORANGE,background:"transparent",color:ORANGE,borderRadius:SHP_THEME.cardRadius,padding:"1px 6px",fontSize:"10px",fontWeight:"700",cursor:"pointer"},{text:"\u270f\ufe0f "+this._t("nutrition_fill")});
              fillBtn.addEventListener("click",(e)=>{ e.stopPropagation(); this._openNutritionModal(metaLot); });
              missRow.appendChild(fillBtn);
            }
            nutWrap.appendChild(missRow);
          }
        }
        if(metaLot.is_water){
          nutWrap.appendChild(this._el("div",{color:BLUE,fontWeight:"600"},{text:"\ud83d\udca7 "+this._t("nutrition_water_zero")}));
        }
        const pkg=this._packageInfo(metaLot);
        if(this._nutritionComplete(n)){
          if(pkg){
            const perPack=this._scaledMacroText(n,pkg.size/100);
            nutWrap.appendChild(this._el("div",{marginTop:"2px"},{text:this._t("nutrition_per_package")+" ("+this._fmtNum(pkg.size,2)+" "+pkg.unit+"): "+perPack}));
            if(g.total>1){
              const total=this._scaledMacroText(n,pkg.size/100*g.total);
              nutWrap.appendChild(this._el("div",{marginTop:"1px"},{text:this._t("nutrition_group_total")+" ("+g.total+"): "+total}));
            }
          } else {
            nutWrap.appendChild(this._el("div",{marginTop:"2px",color:ORANGE},{text:"\u26a0\ufe0f "+this._t("nutrition_package_missing")}));
          }
        }
      } else {
        nutWrap.appendChild(this._el("div",{},{text:this._t("nutrition_missing")}));
      }
      if(metaLot.is_water){
        const wg=this._groupWaterLiters(g.lots);
        if(wg.liters>0){
          let waterText=this._t("nutrition_water_value",{liters:this._fmtNum(wg.liters,2)});
          if(wg.missing>0) waterText+=this._t("nutrition_water_partial",{missing:wg.missing});
          nutWrap.appendChild(this._el("div",{color:BLUE,fontWeight:"700"},{text:"\ud83d\udca7 "+waterText}));
        } else if(wg.missing>0){
          nutWrap.appendChild(this._el("div",{color:ORANGE},{text:"\ud83d\udca7 "+this._t("nutrition_water_value",{liters:"0"})+this._t("nutrition_water_partial",{missing:wg.missing})}));
        }
      }
      if(nutWrap.childNodes.length) grp.appendChild(nutWrap);

      const lots=this._el("div",{padding:"6px 10px 10px"});
      g.lots.slice().sort((a,b)=>(a.expiry_date||"9999-12-31").localeCompare(b.expiry_date||"9999-12-31")).forEach(l=>{
        const dd=daysTo(l.expiry_date);
        let barColor=GREEN, subColor=secondaryText, sub=this._t("no_expiry");
        if(dd!==null){
          if(dd<0){
            barColor=RED; subColor=RED;
            sub=this._t("expired_since",{n:Math.abs(dd)});
          } else if(dd===0){
            barColor=RED; subColor=RED;
            sub=this._t("expires_today");
          } else if(dd<=S.daysCritical){

            barColor=RED; subColor=RED;
            sub=this._t("expires_in",{n:dd})+"!";
          } else if(dd<=S.daysBefore){

            barColor=ORANGE; subColor=ORANGE;
            sub=this._t("expires_in",{n:dd});
          } else {
            sub=this._t("expires_on")+this._fmtDate(l.expiry_date, S.dateFormat, dd);
          }
        }
        const row=this._el("div",{display:"flex",alignItems:"center",gap:"10px",padding:"9px 10px",borderRadius:SHP_THEME.cardRadius});
        if(l.barcode){
          row.style.cursor="pointer";
          row.addEventListener("click",()=>this._openEditLotModal({barcode:l.barcode,name:l.name,expiry:l.expiry_date||null,quantity:Number(l.quantity||0),location:l.location||"",package_size:l.package_size,package_unit:l.package_unit,nutrition:l.nutrition,nutrition_source:l.nutrition_source,is_water:l.is_water}));
        }
        row.appendChild(this._el("div",{width:"5px",alignSelf:"stretch",borderRadius:"3px",background:barColor,flex:"0 0 auto"}));
        const main=this._el("div",{flex:"1",minWidth:"0"});
        main.appendChild(this._el("div",{fontSize:"14px",color:primaryText,fontWeight:"600"},{text:"\ud83d\udcc5 "+this._fmtDate(l.expiry_date, S.dateFormat, dd)}));
        main.appendChild(this._el("div",{fontSize:"12px",marginTop:"1px",color:subColor},{text:sub}));
        if(l.location){
          const locLbl=this._locationLabel(l.location);
          main.appendChild(this._el("div",{fontSize:"11px",marginTop:"2px",color:secondaryText,display:"inline-block",background:secBg,borderRadius:SHP_THEME.cardRadius,padding:"1px 7px"},{text:this._locationEmoji(locLbl)+" "+locLbl}));
        }
        row.appendChild(main);
        row.appendChild(this._el("div",{fontSize:"15px",fontWeight:"800",color:primaryText,flex:"0 0 auto"},{text:"\u00d7"+l.quantity}));
        if(l.barcode) row.appendChild(this._el("div",{opacity:".4",fontSize:"14px",flex:"0 0 auto"},{text:"\u270f\ufe0f"}));
        lots.appendChild(row);
      });
      grp.appendChild(lots);
      body.appendChild(grp);
    });

    const actions=this._el("div",{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(120px,1fr))",gap:"8px",marginTop:"6px"});
    const mkBtn=(id,label,accent)=>{
      const b=this._el("button",{display:"flex",alignItems:"center",justifyContent:"center",gap:"6px",padding:"11px 10px",border:"1px solid "+accent,borderRadius:SHP_THEME.cardRadius,fontSize:"14px",fontWeight:"700",cursor:"pointer",color:primaryText,background:SHP_THEME.tint(accent,18)},{id:id,text:label});
      return b;
    };
    const bAdd=mkBtn("scanBtn",this._t("btn_add"),SHP_THEME.success);
    const bManual=mkBtn("manualAddBtn",this._t("btn_manual"),SHP_THEME.accent);
    const bTake=mkBtn("removeScanBtn",this._t("btn_take"),BLUE);
    const bRem=mkBtn("manualRemoveBtn",this._t("btn_remove"),ORANGE);
    const bRef=mkBtn("refreshBtn",this._t("btn_refresh"),SHP_THEME.accent2);
    const bClr=mkBtn("clearBtn",this._t("btn_clear"),RED);
    actions.appendChild(bAdd); actions.appendChild(bManual); actions.appendChild(bTake); actions.appendChild(bRem); actions.appendChild(bRef); actions.appendChild(bClr);
    body.appendChild(actions);

    bRef.addEventListener("click", async (ev)=>{
      const btn=ev.currentTarget; btn.disabled=true; btn.textContent=this._t("refreshing");
      try{
        await this._hass.callService("smart_home_pantry","refresh",{});
        this.dispatchEvent(new CustomEvent("hass-notification",{detail:{message:this._t("pantry_updated")},bubbles:true,composed:true}));
      }catch(err){ console.error(err); alert(this._t("err_update")); }
      finally{ this._render(true); }
    });

    bClr.addEventListener("click", async ()=>{
      const conf=prompt(this._t("confirm_clear"));
      if(conf!==this._t("confirm_clear_word")) return;
      try{ await this._hass.callService("smart_home_pantry","clear_pantry",{}); alert(this._t("pantry_cleared")); this._render(true); }
      catch(err){ console.error(err); alert(this._t("err_clear")); }
    });

    bRem.addEventListener("click", ()=>this._openManualRemove(stateObj));
    bTake.addEventListener("click", ()=>this._openScanner("remove"));
    bAdd.addEventListener("click", ()=>this._openScanner("add"));
    bManual.addEventListener("click", ()=>this._openManualModal());
  }

  _scannerErrore(mode, motivo){
    const overlaySafe = document.querySelector("#shp_scan_overlay");
    if(overlaySafe) overlaySafe.remove();
    let messaggio;
    if(motivo==="insecure"){
      messaggio = this._t("scan_insecure");
    } else if(motivo==="denied"){
      messaggio = this._t("scan_denied");
    } else if(motivo==="nolib"){
      messaggio = this._t("scan_nolib");
    } else if(motivo==="manual"){
      messaggio = this._t("scan_manual");
    } else {
      messaggio = this._t("scan_generic");
    }
    const barcode = prompt(messaggio);
    if(!barcode) return;
    if(mode==="add"){ this._handleScannedBarcode(barcode); }
    else {
      const qtyStr=prompt(this._t("ask_qty_remove"),"1");
      const qty=Math.max(1,parseInt(qtyStr||"1",10)||1);
      this._hass.callService("smart_home_pantry","remove_quantity",{barcode,quantity:qty});
    }
  }

  async _handleDecodedBarcode(mode, decodedText){
    const code=String(decodedText||"").trim();
    if(!code) return;
    if(mode==="add"){ await this._handleScannedBarcode(code); return; }
    const qtyStr=prompt(this._t("detected")+code+"\n\n"+this._t("ask_qty_remove"),"1");
    const qty=Math.max(1,parseInt(qtyStr||"1",10)||1);
    await this._hass.callService("smart_home_pantry","remove_quantity",{barcode:code,quantity:qty});
    alert(this._t("removed_n",{n:qty}));
  }

  _openNativeScanner(mode, ext){
    if(this._nativeScanCleanup) return true;
    const scanMsg={type:"bar_code/scan",payload:{title:this._t("scan_app_title"),description:this._t("scan_app_desc"),alternative_option_label:this._t("scan_alternative_manual")}};
    const previous=(typeof ext._commandHandler==="function") ? ext._commandHandler : null;
    let finished=false;
    let handler=null;
    const cleanup=()=>{
      if(finished) return;
      finished=true;
      if(ext._commandHandler===handler){
        if(previous){ ext.addCommandHandler(previous); }
        else { try{ ext._commandHandler=undefined; }catch(e){} }
      }
      try{ ext.fireMessage({type:"bar_code/close"}); }catch(e){}
      this._nativeScanCleanup=null;
    };
    const finish=(msg)=>{
      const isResult=msg && msg.command==="bar_code/scan_result";
      const raw=isResult && msg.payload ? String(msg.payload.rawValue||"").trim() : "";
      const abortedReason=(!isResult && msg && msg.payload) ? msg.payload.reason : "";
      cleanup();
      if(isResult){
        if(raw) this._handleDecodedBarcode(mode, raw);
      } else if(abortedReason==="alternative_options"){
        this._scannerErrore(mode, "manual");
      }
    };
    handler=(msg)=>{
      const isOurs=!!(msg && msg.type==="command" && msg.id===scanMsg.id &&
        (msg.command==="bar_code/scan_result" || msg.command==="bar_code/aborted"));
      let prevHandled=false;
      if(previous){
        try{ prevHandled=!!previous(msg); }catch(e){ console.error("External bus handler error", e); }
      }
      if(isOurs){
        if(!prevHandled){
          try{ ext.fireMessage({id:msg.id,type:"result",success:true,result:null}); }catch(e){}
        }
        finish(msg);
        return true;
      }
      return prevHandled;
    };
    ext.addCommandHandler(handler);
    this._nativeScanCleanup=cleanup;
    try{
      ext.fireMessage(scanMsg);
    }catch(e){
      cleanup();
      throw e;
    }
    return true;
  }

  _openScanner(mode){
    const ext=(this._hass && this._hass.auth && this._hass.auth.external) || null;
    if(ext && ext.config && (ext.config.hasBarCodeScanner===true || Number(ext.config.hasBarCodeScanner)===1)){
      try{
        if(this._openNativeScanner(mode, ext)) return;
      }catch(e){
        console.warn("Native barcode scanner failed, falling back", e);
      }
    }
    const secure = window.isSecureContext || window.location.protocol==="https:" || window.location.hostname==="localhost" || window.location.hostname==="127.0.0.1";
    const hasCamera = !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia);
    if(!secure || !hasCamera){
      this._scannerErrore(mode, !secure ? "insecure" : "nolib");
      return;
    }

    const overlay=this._el("div",{position:"fixed",inset:"0",background:"black",zIndex:"9999",display:"flex",flexDirection:"column"},{id:"shp_scan_overlay"});
    const reader=this._el("div",{width:"100%",flex:"1",minHeight:"0"},{id:mode==="add"?"reader":"reader_remove"});
    const closeBtn=this._el("button",{position:"absolute",top:"12px",right:"12px",fontSize:"22px",zIndex:"1",background:"rgba(0,0,0,.55)",color:SHP_THEME.snowLight,border:"none",borderRadius:"50%",width:"44px",height:"44px",cursor:"pointer"},{text:"\u2716"});
    overlay.appendChild(reader); overlay.appendChild(closeBtn);
    document.body.appendChild(overlay);

    const loadLib=()=>new Promise((resolve,reject)=>{
      if(window.Html5Qrcode){resolve();return;}
      const s=document.createElement('script');
      s.src='/smart_home_pantry/html5-qrcode.min.js';
      s.onload=resolve;
      s.onerror=()=>reject(new Error("nolib"));
      document.head.appendChild(s);
    });
    const done = mode==="add" ? "__shp_scan_done" : "__shp_remove_done";
    (async ()=>{
      let qr=null;
      try{
        await loadLib();
        window[done]=false;
        qr=new Html5Qrcode(reader.id);
        closeBtn.onclick=async()=>{try{await qr.stop();}catch(e){} overlay.remove();};
        await qr.start(
          {facingMode:"environment"},
          {fps:10,qrbox:{width:250,height:250}},
          async(decodedText)=>{
            if(window[done]) return; window[done]=true;
            try{await qr.stop();}catch(e){}
            overlay.remove();
            await this._handleDecodedBarcode(mode, decodedText);
          }
        );
      }catch(e){
        try{ if(qr) await qr.stop(); }catch(_){}
        const nome = (e && (e.name||e.message||"")) + "";
        let motivo = "generic";
        if(nome==="nolib") motivo = "nolib";
        else if(/NotAllowed|Permission/i.test(nome)) motivo = "denied";
        else if(/NotFound|NotReadable|Overconstrained/i.test(nome)) motivo = "nolib";
        this._scannerErrore(mode, motivo);
      }
    })();
  }

  async _lookupBarcode(barcode){
    const entity=(this.config&&this.config.entity)||"sensor.smart_home_pantry";
    const requestId="req_"+Date.now()+"_"+Math.floor(Math.random()*100000);
    await this._hass.callService("smart_home_pantry","lookup_barcode",{barcode:barcode,request_id:requestId});
    const deadline=Date.now()+12000;
    while(Date.now()<deadline){
      const st=this._hass.states[entity];
      const lk=st&&st.attributes?st.attributes.lookup:null;
      if(lk&&lk.request_id===requestId) return lk;
      await new Promise(r=>setTimeout(r,250));
    }
    return null;
  }

  async _handleScannedBarcode(barcode){
    barcode=String(barcode||"").trim();
    if(!barcode) return;
    const wait=this._el("div",{position:"fixed",inset:"0",background:"rgba(0,0,0,.4)",zIndex:"10000",display:"flex",alignItems:"center",justifyContent:"center",color:SHP_THEME.snowLight,fontSize:"18px"},{text:this._t("searching")});
    document.body.appendChild(wait);
    let lookup=null;
    try{ lookup=await this._lookupBarcode(barcode); }catch(e){ console.error(e); }
    wait.remove();
    const foundName=(lookup&&lookup.found&&lookup.name)?lookup.name:"";
    this._openAddModal(barcode,foundName,lookup);
  }

  _overlay(){
    return this._el("div",{position:"fixed",inset:"0",background:"rgba(0,0,0,.6)",zIndex:"10001",display:"flex",alignItems:"center",justifyContent:"center",padding:"16px"});
  }
  _modalBox(maxW){
    return this._el("div",{background:SHP_THEME.cardBg,color:SHP_THEME.text,border:"1px solid "+SHP_THEME.divider,borderRadius:SHP_THEME.cardRadius,width:"100%",maxWidth:maxW||"440px",overflow:"hidden",boxShadow:"0 8px 30px rgba(0,0,0,.35)"});
  }
  _modalHeader(title, onClose){
    const hd=this._el("div",{padding:"16px",borderBottom:"1px solid "+SHP_THEME.divider,display:"flex",alignItems:"center",justifyContent:"space-between"});
    hd.appendChild(this._el("h3",{margin:"0",color:SHP_THEME.text,fontSize:"18px"},{text:title}));
    hd.appendChild(this._el("button",{background:"none",border:"none",fontSize:"20px",color:SHP_THEME.secondaryText,cursor:"pointer"},{text:"\u2716",on:{click:onClose}}));
    return hd;
  }
  _label(text){ return this._el("label",{display:"block",fontSize:"13px",color:SHP_THEME.secondaryText,marginBottom:"4px"},{html:text}); }
  _input(opts){
    const i=this._el("input",{fontSize:"16px",height:"36px",color:SHP_THEME.text,background:SHP_THEME.cardBg,border:"1px solid "+SHP_THEME.divider,borderRadius:SHP_THEME.cardRadius,padding:"0 8px",boxSizing:"border-box"});
    if(opts){ if(opts.type)i.type=opts.type; if(opts.value!=null)i.value=opts.value; if(opts.id)i.id=opts.id; if(opts.placeholder)i.placeholder=opts.placeholder; if(opts.readonly){i.readOnly=true;i.style.background=SHP_THEME.secBg;i.style.color=SHP_THEME.secondaryText;} if(opts.width)i.style.width=opts.width; if(opts.min!=null)i.min=opts.min; if(opts.max!=null)i.max=opts.max; if(opts.textAlign)i.style.textAlign=opts.textAlign; if(opts.marginBottom)i.style.marginBottom=opts.marginBottom; if(opts.flex)i.style.flex=opts.flex; if(opts.borderColor)i.style.borderColor=opts.borderColor; }
    if(opts&&opts.type==="date"){ i.addEventListener("click",function(){ try{ if(typeof i.showPicker==="function") i.showPicker(); }catch(e){} }); }
    return i;
  }
  _btn(text, kind){
    const styles={height:"38px",padding:"0 16px",borderRadius:SHP_THEME.cardRadius,cursor:"pointer",fontSize:"15px",border:"1px solid "+SHP_THEME.divider,background:SHP_THEME.secBg,color:SHP_THEME.text,fontWeight:"600"};
    if(kind==="green"){styles.background=SHP_THEME.tint(SHP_THEME.success,18);styles.color=SHP_THEME.text;styles.border="1px solid "+SHP_THEME.success;styles.fontWeight="bold";}
    if(kind==="blue"){styles.background=SHP_THEME.tint(SHP_THEME.accent,18);styles.color=SHP_THEME.text;styles.border="1px solid "+SHP_THEME.accent;styles.fontWeight="bold";}
    if(kind==="red"){styles.background=SHP_THEME.tint(SHP_THEME.error,18);styles.color=SHP_THEME.text;styles.border="1px solid "+SHP_THEME.error;styles.fontWeight="bold";}
    return this._el("button",styles,{text:text});
  }
  _smallBtn(text){ return this._el("button",{width:"36px",height:"36px",fontSize:"18px",borderRadius:SHP_THEME.cardRadius,border:"1px solid "+SHP_THEME.divider,background:SHP_THEME.secBg,color:SHP_THEME.text,cursor:"pointer"},{text:text}); }

  _userLocations(){
    const S=this._lastSettings||{};
    let list=Array.isArray(S.locations)?S.locations.slice():[];
    if(list.length===0) list=["Dispensa","Frigo","Freezer"];
    return list;
  }

  _locationSelect(current){
    const sel=this._el("select",{fontSize:"16px",height:"36px",color:SHP_THEME.text,background:SHP_THEME.cardBg,border:"1px solid "+SHP_THEME.divider,borderRadius:SHP_THEME.cardRadius,padding:"0 8px",width:"100%",boxSizing:"border-box"});
    const cur=this._locationLabel(current||"");
    const opts=[["",this._t("loc_none")]];
    this._userLocations().forEach(loc=>opts.push([loc,loc]));
    if(cur && !this._userLocations().some(l=>l===cur)) opts.push([cur,cur]);
    opts.forEach(([val,lbl])=>{
      const o=this._el("option",null,{text:lbl});
      o.value=val;
      if((cur||"")===val) o.selected=true;
      sel.appendChild(o);
    });
    return sel;
  }

  _locationLabel(code){
    const legacy={pantry:"loc_pantry",fridge:"loc_fridge",freezer:"loc_freezer"};
    if(code && legacy[code]) return this._t(legacy[code]);
    return code || "";
  }

  _locationEmoji(loc){
    const n=String(loc||"").toLowerCase();
    if(/frigo|fridge|refriger/.test(n)) return "\u2744\ufe0f";
    if(/freezer|congelat/.test(n)) return "\ud83e\uddca";
    if(/dispensa|pantry|credenza|cantina|cellar/.test(n)) return "\ud83e\uddfa";
    return "\ud83d\udccd";
  }

  _packageRow(size, unit){
    const row=this._el("div",{display:"flex",alignItems:"center",gap:"8px"});
    const inp=this._input({type:"number",min:0.1,value:(size!=null?size:""),placeholder:this._t("package_placeholder"),flex:"1"});
    inp.step="any";
    const sel=this._el("select",{fontSize:"16px",height:"36px",color:SHP_THEME.text,background:SHP_THEME.cardBg,border:"1px solid "+SHP_THEME.divider,borderRadius:SHP_THEME.cardRadius,padding:"0 8px"});
    const opts=[["g",this._t("unit_g")],["ml",this._t("unit_ml")],["L",this._t("unit_l")]];
    opts.forEach(([val,lbl])=>{
      const o=this._el("option",null,{text:lbl});
      o.value=val;
      if(String(unit||"g")===val) o.selected=true;
      sel.appendChild(o);
    });
    row.appendChild(inp); row.appendChild(sel);
    return {row,inp,sel};
  }

  _openAddModal(barcode, foundName, lookup){
    const notFound=!foundName;
    const ov=this._overlay();
    const box=this._modalBox("440px");
    const close=()=>ov.remove();
    box.appendChild(this._modalHeader(this._t("modal_add"), close));
    const bodyM=this._el("div",{padding:"16px"});

    bodyM.appendChild(this._label(this._t("lbl_barcode")));
    const barInp=this._input({type:"text",value:barcode,readonly:true,width:"100%",marginBottom:"14px"});
    bodyM.appendChild(barInp);

    bodyM.appendChild(this._label(this._t("lbl_name")+(notFound?' <span style="color:'+SHP_THEME.warning+'">'+this._t("not_found_hint")+'</span>':'')));
    const nameInp=this._input({type:"text",value:foundName,placeholder:this._t("name_placeholder"),width:"100%",marginBottom:"14px",borderColor:notFound?SHP_THEME.warning:SHP_THEME.divider});
    bodyM.appendChild(nameInp);

    const lookupNutrition=lookup && lookup.nutrition ? lookup.nutrition : null;
    if(lookup){
      let previewText;
      if(lookupNutrition){
        previewText="\ud83d\udd25 "+this._macroText(lookupNutrition)+" \u00b7 "+this._t("nutrition_per_100");
        if(lookup.is_water) previewText+=" \u00b7 "+this._t("nutrition_water_zero");
      } else {
        previewText=this._t("nutrition_missing");
      }
      bodyM.appendChild(this._el("div",{fontSize:"12px",padding:"8px 10px",borderRadius:SHP_THEME.cardRadius,background:SHP_THEME.secBg,border:"1px solid "+SHP_THEME.divider,color:SHP_THEME.secondaryText,marginBottom:"14px"},{text:previewText}));
    }

    bodyM.appendChild(this._label(this._t("lbl_package")));
    const pkg=this._packageRow(lookup && lookup.package_size, lookup && lookup.package_unit);
    pkg.row.style.marginBottom="14px";
    bodyM.appendChild(pkg.row);

    bodyM.appendChild(this._label(this._t("lbl_quantity")));
    const qtyRow=this._el("div",{display:"flex",alignItems:"center",gap:"8px",marginBottom:"14px"});
    const minus=this._smallBtn("\u2212"), plus=this._smallBtn("+");
    const qtyInp=this._input({type:"number",min:1,value:1,textAlign:"center",width:"70px"});
    minus.onclick=()=>qtyInp.value=Math.max(1,(parseInt(qtyInp.value,10)||1)-1);
    plus.onclick=()=>qtyInp.value=Math.max(1,(parseInt(qtyInp.value,10)||1)+1);
    qtyRow.appendChild(minus); qtyRow.appendChild(qtyInp); qtyRow.appendChild(plus);
    bodyM.appendChild(qtyRow);

    bodyM.appendChild(this._label(this._t("lbl_expiry")));
    const expRow=this._el("div",{display:"flex",alignItems:"center",gap:"8px",marginBottom:"14px"});
    const expInp=this._input({type:"date",flex:"1"});
    const noDate=this._el("button",{height:"36px",padding:"0 10px",borderRadius:SHP_THEME.cardRadius,border:"1px solid "+SHP_THEME.divider,background:SHP_THEME.secBg,color:SHP_THEME.text,cursor:"pointer"},{text:this._t("none_f"),on:{click:()=>expInp.value=""}});
    expRow.appendChild(expInp); expRow.appendChild(noDate);
    bodyM.appendChild(expRow);

    bodyM.appendChild(this._label(this._t("lbl_location")));
    const locSel=this._locationSelect("");
    this._s(locSel,{marginBottom:"20px"});
    bodyM.appendChild(locSel);

    const btnRow=this._el("div",{display:"flex",justifyContent:"flex-end",gap:"8px"});
    const cancel=this._btn(this._t("cancel")); cancel.onclick=close;
    const save=this._btn(this._t("btn_add_plain"),"green");
    btnRow.appendChild(cancel); btnRow.appendChild(save);
    bodyM.appendChild(btnRow);

    box.appendChild(bodyM); ov.appendChild(box); document.body.appendChild(ov);
    ov.addEventListener("click",(e)=>{ if(e.target===ov) close(); });
    if(notFound) setTimeout(()=>nameInp.focus(),50);

    save.onclick=async()=>{
      const name=nameInp.value.trim();
      if(!name){ alert(this._t("ask_name")); nameInp.focus(); return; }
      let qty=parseInt(qtyInp.value,10); if(isNaN(qty)||qty<1) qty=1;
      const expiry=expInp.value||null;
      const location=locSel.value||"";
      const pkgNorm=this._normalizePackageInput(pkg.inp.value,pkg.sel.value);
      let sendPkg=false;
      if(pkgNorm){
        const orig=(lookup && lookup.package_size && lookup.package_unit)?this._normalizePackageInput(String(lookup.package_size),lookup.package_unit):null;
        sendPkg=!orig || orig.size!==pkgNorm.size || orig.unit!==pkgNorm.unit;
      }
      const payload={barcode:barcode,name:name,expiry_date:expiry,location:location};
      if(sendPkg && pkgNorm){ payload.package_size=pkgNorm.size; payload.package_unit=pkgNorm.unit; }
      save.disabled=true; save.textContent="...";
      try{
        for(let i=0;i<qty;i++){ await this._hass.callService("smart_home_pantry","add_product",payload); }
        this.dispatchEvent(new CustomEvent("hass-notification",{detail:{message:this._t("added_n",{n:qty})+" \u00d7 "+name},bubbles:true,composed:true}));
        close();
      }catch(err){ console.error(err); alert(this._t("err_add")); save.disabled=false; save.textContent=this._t("btn_add_plain"); }
    };
  }

  _openManualModal(){
    const ov=this._overlay();
    const box=this._modalBox("440px");
    const close=()=>ov.remove();
    box.appendChild(this._modalHeader(this._t("modal_manual"), close));
    const bodyM=this._el("div",{padding:"16px"});

    bodyM.appendChild(this._label(this._t("lbl_name")));
    const nameInp=this._input({type:"text",value:"",placeholder:this._t("name_placeholder"),width:"100%",marginBottom:"14px"});
    bodyM.appendChild(nameInp);

    bodyM.appendChild(this._label(this._t("lbl_quantity")));
    const qtyRow=this._el("div",{display:"flex",alignItems:"center",gap:"8px",marginBottom:"14px"});
    const minus=this._smallBtn("\u2212"), plus=this._smallBtn("+");
    const qtyInp=this._input({type:"number",min:1,value:1,textAlign:"center",width:"70px"});
    minus.onclick=()=>qtyInp.value=Math.max(1,(parseInt(qtyInp.value,10)||1)-1);
    plus.onclick=()=>qtyInp.value=Math.max(1,(parseInt(qtyInp.value,10)||1)+1);
    qtyRow.appendChild(minus); qtyRow.appendChild(qtyInp); qtyRow.appendChild(plus);
    bodyM.appendChild(qtyRow);

    bodyM.appendChild(this._label(this._t("lbl_expiry")));
    const expRow=this._el("div",{display:"flex",alignItems:"center",gap:"8px",marginBottom:"14px"});
    const expInp=this._input({type:"date",flex:"1"});
    const noDate=this._el("button",{height:"36px",padding:"0 10px",borderRadius:SHP_THEME.cardRadius,border:"1px solid "+SHP_THEME.divider,background:SHP_THEME.secBg,color:SHP_THEME.text,cursor:"pointer"},{text:this._t("none_f"),on:{click:()=>expInp.value=""}});
    expRow.appendChild(expInp); expRow.appendChild(noDate);
    bodyM.appendChild(expRow);

    bodyM.appendChild(this._label(this._t("lbl_location")));
    const locSel=this._locationSelect("");
    this._s(locSel,{marginBottom:"20px"});
    bodyM.appendChild(locSel);

    const btnRow=this._el("div",{display:"flex",justifyContent:"flex-end",gap:"8px"});
    const cancel=this._btn(this._t("cancel")); cancel.onclick=close;
    const save=this._btn(this._t("btn_add_plain"),"green");
    btnRow.appendChild(cancel); btnRow.appendChild(save);
    bodyM.appendChild(btnRow);

    box.appendChild(bodyM); ov.appendChild(box); document.body.appendChild(ov);
    ov.addEventListener("click",(e)=>{ if(e.target===ov) close(); });
    setTimeout(()=>nameInp.focus(),50);

    save.onclick=async()=>{
      const name=nameInp.value.trim();
      if(!name){ alert(this._t("ask_name")); nameInp.focus(); return; }
      let qty=parseInt(qtyInp.value,10); if(isNaN(qty)||qty<1) qty=1;
      const expiry=expInp.value||null;
      const location=locSel.value||"";
      const barcode="manual_"+Date.now()+"_"+Math.random().toString(36).slice(2,8);
      save.disabled=true; save.textContent="...";
      try{
        for(let i=0;i<qty;i++){ await this._hass.callService("smart_home_pantry","add_product",{barcode:barcode,name:name,expiry_date:expiry,location:location}); }
        this.dispatchEvent(new CustomEvent("hass-notification",{detail:{message:this._t("added_n",{n:qty})+" \u00d7 "+name},bubbles:true,composed:true}));
        close();
      }catch(err){ console.error(err); alert(this._t("err_add")); save.disabled=false; save.textContent=this._t("btn_add_plain"); }
    };
  }

  _openEditLotModal(lot){
    const ov=this._overlay();
    const box=this._modalBox("420px");
    const close=()=>ov.remove();
    box.appendChild(this._modalHeader(this._t("modal_edit"), close));
    const bodyM=this._el("div",{padding:"16px"});
    bodyM.appendChild(this._el("div",{fontWeight:"bold",color:SHP_THEME.text,marginBottom:"12px"},{text:lot.name||lot.barcode}));

    bodyM.appendChild(this._label(this._t("lbl_quantity")));
    const qtyRow=this._el("div",{display:"flex",alignItems:"center",gap:"8px",marginBottom:"16px"});
    const minus=this._smallBtn("\u2212"), plus=this._smallBtn("+");
    const qtyInp=this._input({type:"number",min:0,value:lot.quantity,textAlign:"center",width:"70px"});
    minus.onclick=()=>qtyInp.value=Math.max(0,(parseInt(qtyInp.value,10)||0)-1);
    plus.onclick=()=>qtyInp.value=Math.max(0,(parseInt(qtyInp.value,10)||0)+1);
    qtyRow.appendChild(minus); qtyRow.appendChild(qtyInp); qtyRow.appendChild(plus);
    qtyRow.appendChild(this._el("span",{fontSize:"12px",color:SHP_THEME.secondaryText},{text:this._t("remove_lot_hint")}));
    bodyM.appendChild(qtyRow);

    bodyM.appendChild(this._label(this._t("lbl_expiry")));
    const expRow=this._el("div",{display:"flex",alignItems:"center",gap:"8px",marginBottom:"14px"});
    const expInp=this._input({type:"date",value:lot.expiry||"",flex:"1"});
    const noDate=this._el("button",{height:"36px",padding:"0 10px",borderRadius:SHP_THEME.cardRadius,border:"1px solid "+SHP_THEME.divider,background:SHP_THEME.secBg,color:SHP_THEME.text,cursor:"pointer"},{text:this._t("none_f"),on:{click:()=>expInp.value=""}});
    expRow.appendChild(expInp); expRow.appendChild(noDate);
    bodyM.appendChild(expRow);

    bodyM.appendChild(this._label(this._t("lbl_location")));
    const locSel=this._locationSelect(lot.location||"");
    this._s(locSel,{marginBottom:"14px"});
    bodyM.appendChild(locSel);

    bodyM.appendChild(this._label(this._t("lbl_package")));
    const pkg=this._packageRow(lot.package_size, lot.package_unit);
    pkg.row.style.marginBottom="14px";
    bodyM.appendChild(pkg.row);

    const nutBtn=this._btn(this._t("btn_edit_nutrition"));
    this._s(nutBtn,{width:"100%",marginBottom:"12px"});
    nutBtn.onclick=()=>{ close(); this._openNutritionModal(lot); };
    bodyM.appendChild(nutBtn);

    const btnRow=this._el("div",{display:"flex",justifyContent:"flex-end",gap:"8px"});
    const cancel=this._btn(this._t("cancel")); cancel.onclick=close;
    const save=this._btn(this._t("save"),"blue");
    btnRow.appendChild(cancel); btnRow.appendChild(save);
    bodyM.appendChild(btnRow);

    box.appendChild(bodyM); ov.appendChild(box); document.body.appendChild(ov);
    ov.addEventListener("click",(e)=>{ if(e.target===ov) close(); });

    save.onclick=async()=>{
      let newQty=parseInt(qtyInp.value,10); if(isNaN(newQty)||newQty<0) newQty=lot.quantity;
      const newExpiry=expInp.value||null;
      const newLocation=locSel.value||"";
      const oldLocation=this._locationLabel(lot.location||"");
      const qtyChanged=newQty!==lot.quantity;
      const expiryChanged=newExpiry!==(lot.expiry||null);
      const locationChanged=newLocation!==oldLocation;
      const origPkg=(lot.package_size && lot.package_unit)?{size:Number(lot.package_size),unit:String(lot.package_unit)}:null;
      const newPkg=this._normalizePackageInput(pkg.inp.value,pkg.sel.value);
      const pkgChanged=JSON.stringify(origPkg)!==JSON.stringify(newPkg);
      if(!qtyChanged&&!expiryChanged&&!locationChanged&&!pkgChanged){ close(); return; }
      if(newQty===0&&!confirm(this._t("confirm_remove_lot")+(lot.name||lot.barcode)+"?")) return;
      const payload={barcode:lot.barcode,old_expiry_date:lot.expiry||"",old_location:lot.location||""};
      if(qtyChanged) payload.quantity=newQty;
      if(expiryChanged) payload.new_expiry_date=newExpiry||"";
      if(locationChanged) payload.new_location=newLocation;
      if(pkgChanged){
        if(newPkg){ payload.package_size=newPkg.size; payload.package_unit=newPkg.unit; }
        else { payload.package_size=""; payload.package_unit=pkg.sel.value; }
      }
      save.disabled=true; save.textContent="...";
      try{
        await this._hass.callService("smart_home_pantry","update_lot",payload);
        this.dispatchEvent(new CustomEvent("hass-notification",{detail:{message:this._t("lot_updated")},bubbles:true,composed:true}));
        close();
      }catch(err){ console.error(err); alert(this._t("err_edit")); save.disabled=false; save.textContent=this._t("save"); }
    };
  }

  _openNutritionModal(lot){
    const ORANGE=SHP_THEME.warning;
    const ov=this._overlay();
    const box=this._modalBox("440px");
    const close=()=>ov.remove();
    box.appendChild(this._modalHeader(this._t("modal_nutrition"), close));
    const bodyM=this._el("div",{padding:"16px"});
    bodyM.appendChild(this._el("div",{fontWeight:"bold",color:SHP_THEME.text,marginBottom:"8px"},{text:lot.name||lot.barcode}));
    bodyM.appendChild(this._el("div",{fontSize:"12px",color:SHP_THEME.secondaryText,marginBottom:"14px"},{text:this._t("nutrition_hint")}));

    const current=lot.nutrition || {};
    const grid=this._el("div",{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"10px",marginBottom:"14px"});
    const mkField=(key,label,gridEl,missing)=>{
      const wrap=this._el("div");
      const lbl=this._el("label",{display:"block",fontSize:"12px",color:SHP_THEME.secondaryText,marginBottom:"4px"},{text:label});
      if(missing){
        lbl.appendChild(this._el("span",{marginLeft:"6px",color:ORANGE,fontWeight:"700",fontSize:"10px"},{text:"\u26a0\ufe0f "+this._t("nutrition_field_missing")}));
      }
      wrap.appendChild(lbl);
      const inpOpts={type:"number",min:0,value:(current[key]!=null?current[key]:""),width:"100%"};
      if(missing) inpOpts.borderColor=ORANGE;
      const inp=this._input(inpOpts);
      inp.step="any";
      wrap.appendChild(inp);
      gridEl.appendChild(wrap);
      return inp;
    };
    const kcalInp=mkField("kcal",this._t("nutrition_calories")+" (kcal)",grid,false);
    const proteinInp=mkField("protein",this._t("nutrition_protein")+" (g)",grid,false);
    const carbsInp=mkField("carbs",this._t("nutrition_carbs")+" (g)",grid,false);
    const fatInp=mkField("fat",this._t("nutrition_fat")+" (g)",grid,false);
    bodyM.appendChild(grid);

    bodyM.appendChild(this._el("div",{fontSize:"12px",color:SHP_THEME.secondaryText,fontWeight:"700",margin:"4px 0 8px"},{text:this._t("nutrition_extras_section")}));
    const extraGrid=this._el("div",{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"10px",marginBottom:"18px"});
    const missingSet=new Set(this._extraMissingKeys(current));
    const extraDefs=[
      ["saturated_fat",this._t("nutrition_saturated_fat")+" (g)"],
      ["sugars",this._t("nutrition_sugars")+" (g)"],
      ["fiber",this._t("nutrition_fiber")+" (g)"],
      ["salt",this._t("nutrition_salt")+" (g)"]
    ];
    const extraInputs={};
    extraDefs.forEach(([key,label])=>{
      extraInputs[key]=mkField(key,label,extraGrid,missingSet.has(key));
    });
    bodyM.appendChild(extraGrid);

    const parseVal=(inp)=>{
      const raw=String(inp.value||"").trim();
      if(!raw) return {ok:true,value:null};
      const val=Number(raw.replace(",","."));
      if(!Number.isFinite(val)||val<0) return {ok:false,value:null};
      return {ok:true,value:val};
    };

    const btnRow=this._el("div",{display:"flex",justifyContent:"space-between",alignItems:"center",gap:"8px",flexWrap:"wrap"});
    const rightRow=this._el("div",{display:"flex",gap:"8px",marginLeft:"auto"});
    const cancel=this._btn(this._t("cancel")); cancel.onclick=close;
    const save=this._btn(this._t("save"),"blue");
    rightRow.appendChild(cancel); rightRow.appendChild(save);

    if(!String(lot.barcode||"").startsWith("manual_")){
      const reset=this._btn(this._t("btn_reset_nutrition"));
      reset.onclick=async()=>{
        if(!confirm(this._t("confirm_reset_nutrition"))) return;
        reset.disabled=true; reset.textContent="...";
        try{
          await this._hass.callService("smart_home_pantry","reset_nutrition",{barcode:lot.barcode});
          this.dispatchEvent(new CustomEvent("hass-notification",{detail:{message:this._t("nutrition_reset")},bubbles:true,composed:true}));
          close();
        }catch(err){ console.error(err); alert(this._t("err_nutrition")); reset.disabled=false; reset.textContent=this._t("btn_reset_nutrition"); }
      };
      btnRow.appendChild(reset);
    }
    btnRow.appendChild(rightRow);
    bodyM.appendChild(btnRow);

    box.appendChild(bodyM); ov.appendChild(box); document.body.appendChild(ov);
    ov.addEventListener("click",(e)=>{ if(e.target===ov) close(); });

    const fieldDefs=[
      ["kcal",kcalInp],
      ["protein",proteinInp],
      ["carbs",carbsInp],
      ["fat",fatInp],
      ["saturated_fat",extraInputs.saturated_fat],
      ["sugars",extraInputs.sugars],
      ["fiber",extraInputs.fiber],
      ["salt",extraInputs.salt]
    ];
    save.onclick=async()=>{
      const parsed=fieldDefs.map(([key,inp])=>parseVal(inp));
      if(parsed.some(p=>!p.ok)){
        alert(this._t("nutrition_at_least_one"));
        return;
      }
      if(parsed.every(p=>p.value===null)){
        alert(this._t("nutrition_at_least_one"));
        return;
      }
      const incoming={};
      fieldDefs.forEach(([key],idx)=>{ incoming[key]=parsed[idx].value; });
      if(incoming.saturated_fat!==null && incoming.fat!==null && incoming.saturated_fat>incoming.fat+0.01){
        alert(this._t("nutrition_satfat_invalid"));
        return;
      }
      const payload={barcode:lot.barcode};
      let changed=0;
      fieldDefs.forEach(([key])=>{
        const orig=this._num(current[key]);
        const val=incoming[key];
        if(val!==orig){
          payload[key]=val;
          changed++;
        }
      });
      if(!changed){ close(); return; }
      save.disabled=true; save.textContent="...";
      try{
        await this._hass.callService("smart_home_pantry","update_nutrition",payload);
        this.dispatchEvent(new CustomEvent("hass-notification",{detail:{message:this._t("nutrition_saved")},bubbles:true,composed:true}));
        close();
      }catch(err){ console.error(err); alert(this._t("err_nutrition")); save.disabled=false; save.textContent=this._t("save"); }
    };
  }

  _openManualRemove(stateObj){
    const groups={};
    (stateObj.attributes&&stateObj.attributes.products||[]).forEach(p=>{
      const key=p.barcode||p.name;
      if(!groups[key]) groups[key]={key,barcode:p.barcode,name:p.name,total:0,next:null};
      groups[key].total+=Number(p.quantity||0);
      const e=p.expiry_date;
      if(e&&(groups[key].next===null||e<groups[key].next)) groups[key].next=e;
    });
    const list=Object.values(groups).filter(g=>g.total>0);
    if(list.length===0){ alert(this._t("empty_short")); return; }
    list.sort((a,b)=>(a.next||"9999-12-31").localeCompare(b.next||"9999-12-31")||(a.name||"").localeCompare(b.name||""));

    const ov=this._overlay();
    const box=this._modalBox("520px");
    this._s(box,{maxHeight:"80vh",display:"flex",flexDirection:"column"});
    const close=()=>ov.remove();
    box.appendChild(this._modalHeader(this._t("modal_remove"), close));
    box.appendChild(this._el("div",{fontSize:"12px",color:SHP_THEME.secondaryText,padding:"8px 16px 0"},{text:this._t("fefo_note")}));
    const listWrap=this._el("div",{overflowY:"auto",padding:"8px 16px 16px"});

    list.forEach(g=>{
      const row=this._el("div",{display:"flex",alignItems:"center",justifyContent:"space-between",gap:"8px",padding:"10px",borderBottom:"1px solid "+SHP_THEME.divider});
      const info=this._el("div",{});
      info.appendChild(this._el("div",{fontWeight:"bold",color:SHP_THEME.text},{text:g.name||g.barcode}));
      info.appendChild(this._el("div",{fontSize:"12px",color:SHP_THEME.secondaryText},{text:this._t("available")+g.total+(g.next?this._t("first_expiry")+g.next:"")}));
      row.appendChild(info);
      const ctrl=this._el("div",{display:"flex",alignItems:"center",gap:"6px"});
      const minus=this._el("button",{width:"32px",height:"32px",fontSize:"18px",borderRadius:SHP_THEME.cardRadius,border:"1px solid "+SHP_THEME.divider,background:SHP_THEME.secBg,color:SHP_THEME.text,cursor:"pointer"},{text:"\u2212"});
      const qtyInp=this._input({type:"number",min:1,max:g.total,value:1,textAlign:"center",width:"52px"});
      const plus=this._el("button",{width:"32px",height:"32px",fontSize:"18px",borderRadius:SHP_THEME.cardRadius,border:"1px solid "+SHP_THEME.divider,background:SHP_THEME.secBg,color:SHP_THEME.text,cursor:"pointer"},{text:"+"});
      const remBtn=this._el("button",{height:"34px",padding:"0 10px",borderRadius:SHP_THEME.cardRadius,border:"1px solid "+SHP_THEME.error,background:SHP_THEME.tint(SHP_THEME.error,18),color:SHP_THEME.text,fontWeight:"bold",cursor:"pointer"},{text:this._t("remove")});
      const clamp=()=>{ let v=parseInt(qtyInp.value,10); if(isNaN(v)||v<1)v=1; if(v>g.total)v=g.total; qtyInp.value=v; return v; };
      minus.onclick=()=>qtyInp.value=Math.max(1,(parseInt(qtyInp.value,10)||1)-1);
      plus.onclick=()=>qtyInp.value=Math.min(g.total,(parseInt(qtyInp.value,10)||1)+1);
      qtyInp.onchange=clamp;
      remBtn.onclick=async()=>{
        const qty=clamp();
        if(!g.barcode){ alert(this._t("no_barcode_item")); return; }
        if(!confirm(this._t("confirm_remove_item",{n:qty,name:(g.name||g.barcode)}))) return;
        remBtn.disabled=true; remBtn.textContent="...";
        try{
          await this._hass.callService("smart_home_pantry","remove_quantity",{barcode:g.barcode,quantity:qty});
          this.dispatchEvent(new CustomEvent("hass-notification",{detail:{message:this._t("removed_n",{n:qty})+" \u00d7 "+(g.name||g.barcode)},bubbles:true,composed:true}));
          close();
        }catch(err){ console.error(err); alert(this._t("err_remove")); remBtn.disabled=false; remBtn.textContent=this._t("remove"); }
      };
      ctrl.appendChild(minus); ctrl.appendChild(qtyInp); ctrl.appendChild(plus); ctrl.appendChild(remBtn);
      row.appendChild(ctrl);
      listWrap.appendChild(row);
    });

    box.appendChild(listWrap); ov.appendChild(box); document.body.appendChild(ov);
    ov.addEventListener("click",(e)=>{ if(e.target===ov) close(); });
  }

  async _downloadExpired(btn){
    const originale = btn ? btn.textContent : null;
    if(btn){ btn.disabled = true; btn.textContent = "..."; }
    try{
      const signed = await this._hass.callWS({
        type: "auth/sign_path",
        path: "/smart_home_pantry/export_expired.xlsx",
        expires: 60
      });
      const a = document.createElement("a");
      a.href = signed.path;
      a.download = "prodotti_scaduti.xlsx";
      document.body.appendChild(a);
      a.click();
      a.remove();
    }catch(err){
      console.error("Download export fallito", err);
      alert(this._t("err_download"));
    }finally{
      if(btn){ btn.disabled = false; btn.textContent = originale; }
    }
  }

  async _clearExpired(count, btn){
    const quanti = count === 1 ? this._t("expired_one") : this._t("expired_many",{n:count});
    if(!confirm(this._t("confirm_remove_expired",{items:quanti}))) return;
    const originale = btn ? btn.textContent : null;
    if(btn){ btn.disabled = true; btn.textContent = "..."; }
    try{
      await this._hass.callService("smart_home_pantry", "clear_expired", {});
      this.dispatchEvent(new CustomEvent("hass-notification",{
        detail:{message:this._t("expired_cleared")},
        bubbles:true, composed:true
      }));
      this._render(true);
    }catch(err){
      console.error("clear_expired fallito", err);
      alert(this._t("err_remove_expired"));
      if(btn){ btn.disabled = false; btn.textContent = originale; }
    }
  }

  getCardSize(){ return 4; }
}

if(!customElements.get("smart-home-pantry-card")){
  customElements.define("smart-home-pantry-card", SmartHomePantryCard);
}
