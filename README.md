# Vizualizace Slezského divadla Opava na webu pomocí 3D technologií
**Bc. František Gurecký**\
**155YDPD**\
**Fakulta stavební ČVUT v Praze**

## Výstupy
 - GitHub Pages hostovaný [web](https://gureckyfrantisek.github.io/SlezskeDivadloOpava/)
 - zdrojový kód v tomto repozitáři
 - [model Divadla ve SketchUpu](assets/model/DivadloOpava.skp)
 - pracovní postup ve formě tohoto README.md

## Volba objektu
K modelování jsem si vybral Slezské divadlo v Opavě, protože z Opavy pocházím a mám k ní i k divadlu osobní vztah, jelikož v něm má sestra vystupovala jako malá.

## Pracovní postup
### Výběr podkladů
Nejčastěji jsem při modelování využíval panorama na portálu [Mapy.cz](https://mapy.com/s/jogejosoze), které je kolem Divadla pořízeno ze všech stran. Protože budova stále stojí a funguje, mohl jsem použít aktuální podklady, pro zajímavost jsem hledal také v [katalogu Národního památkového ústavu](https://pamatkovykatalog.cz/slezske-divadlo-12701214). Archivní snímky na hlavní stránce jsem pak našel přímo na [stránkách Divadla](https://www.slezskedivadlo.cz/p/historie-slezskeho-divadla).

Jako podklad pro model jsem použil půdorys z dat [ZABAGED](https://geoportal.cuzk.cz/(S(xlua13ekpcmmiflj5kgulng1))/Default.aspx?mode=TextMeta&side=zabaged&metadataID=CZ-CUZK-ZABAGED-VP&mapid=8&head_tab=sekce-02-gp&menu=241), ty jsem použil také pro zpracování blízkého okolí spolu s [DMR 5G](https://geoportal.cuzk.cz/(S(xlua13ekpcmmiflj5kgulng1))/Default.aspx?mode=TextMeta&side=vyskopis&metadataID=CZ-CUZK-DMR5G-V&head_tab=sekce-02-gp&menu=302) a [DMPOK](https://geoportal.cuzk.cz/(S(xlua13ekpcmmiflj5kgulng1))/Default.aspx?mode=TextMeta&side=vyskopis&metadataID=CZ-CUZK-DMPOK&head_tab=sekce-02-gp&menu=3032), jejichž rozdíl mi posloužil jako odhad výšky budov.

Bohužel se mi nepodařilo, kromě [technických parametrů jevišť](https://www.slezskedivadlo.cz/p/technicke-parametry-divadla), najít přesné výkresy budovy, musel jsem tedy vycházet pouze z fotografií a panoramat.

### 3D modelování objektu
3D model jsem na základě podkladů vyhotovil v online verzi softwaru SketchUp, který je dostupný zdarma všem registrovaným uživatelům. Zpočátku jsem si nebyl jistý, jakou zvolit míru generalizace, nakonec jsem však dokázal najít únosné optimum a model vyhotovil.

Model jsem vytvářel s rovnou podstavou, což při osazení do reálného terénu, který je svažitý, způsobilo mírné obtíže. Na terén jsem však myslel již předem a vytvořil jsem modelu podezdívku, kterou má Divadlo i ve skutečnosti, tu poté stačilo pouze *extrudovat* pod povrch a model správně zapadl.

Za snímky pro tvorbu textur patří díky hlavně mému bratrovi, který šel v nejchladnějších dnech roku snímkovat všechny druhy fasád Divadla, protože jsem sám nemohl.

### Podkladový terén
Pomocí [Geoprohlížeče](https://ags.cuzk.gov.cz/geoprohlizec/) jsem exportoval vybraná data v rozsahu centra Opavy, abych mohl u panoramat v minimapě zobrazit okolí i při větším oddálení. Pro podkladový terén jsem pak použil čtverec o rozloze zhruba 500x500 metrů, protože nebylo Divadlo ve středu výřezu a bylo také otočeno pro zjednodušení procesu modelování, posunul jsem jej na správnou pozici manuálně.

### Vizualizace na webu
Jako vzor jsem použil kód vytvořený na cvičení, který jsem pár jednoduchými záměnami upravil do aktuální podoby. Vizuálně stránka ladí s barevným stylem loga Divadla.

## Využití AI
Ke zpracování byla AI využita v počátku práce při rešerši a výběru podkladů, objevil jsem tak například stránky NPÚ.

Při modelování ani při přípravě podkladového terénu jsem AI nevyužil. Myslím si, že úpravami modelu tak, abych s ním byl plně spokojen a nebyl příliš generický, nebo naopak příliš detailní, bych strávil více času, než vlastním modelováním. Navíc jsem se chtěl práci se softwarem SketchUp naučit i sám do budoucna a odreagovat se od ostatních předmětů.

AI jsem využil také k rychlejší tvorbě textur. Při velikosti modelu na webu nebyla potřeba bezchybná textura, takže mi stačilo, aby působila věrohodně. Oproti klasickému fotogrametrickému postupu se tím tvorba textur výrazně urychlila, za cenu menší detailnosti. Při větším přiblížení je patrná jistá zrnitost. Využit byl nástroj [MeshyAI](https://www.meshy.ai/).

Vizualizaci na webu jsem připravil z drtivé většiny sám s [podklady ze cvičení](https://k155cvut.github.io/ydpd/cviceni/cviceni11/), AI jsem využil ke konci při finálních úpravách CSS pro responzivitu a správné navigaci při hostování na GitHub pages, nejvíc pak při zobrazení vyskakovacího okna (dialogu) se zdroji. Dialog jsem v HTML neznal, v minulosti jsem se snažil podobnou funkcionalitu napodobit divem a logikou v JavaScriptu.

I toto README jsem 22.12.2026 sepsal vlastnoručně :)
