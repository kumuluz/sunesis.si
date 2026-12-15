---
layout: post
title: 'Sunesis s projektom MIRAGE razvija novo generacijo kibernetske zaščite kritične digitalne infrastrukture'
date: 2026-10-01
author: ezupancic
language: sl
translationKey: citadel-mirage
categories: [Research & Innovation, Cloud-native & DevOps]
tags: [CITADEL, MIRAGE, Kubernetes, Moving Target Defense, kibernetska varnost]
---

Kako lahko nenehno spreminjamo okolje, v katerem teče aplikacija, ne da bi uporabnik to opazil? V Sunesisu s projektom MIRAGE v okviru CITADEL razvijamo takšno zaščito za okolja Kubernetes.

<!--more-->

![Pod zaščitno kupolo so prek oblačne infrastrukture povezane bolnišnica, elektrarne in telekomunikacijska omrežja v Evropi.](/images/insights/citadel-mirage-moving-target-defense/mirage.webp)

## Ko čas dela v prid napadalcu

Za upravljavca kritične infrastrukture je predvidljivo delovanje sistema nujno. Bolnišnica potrebuje zanesljiv dostop do podatkov, operater elektroenergetskega omrežja pa neprekinjen pregled nad stanjem omrežja. Toda ali mora zato tudi okolje, v katerem tečejo te storitve, ostati ves čas enako?

Če se konfiguracija izvajalnega okolja dalj časa ne spremeni, ostanejo tudi informacije, ki jih je o njem pridobil napadalec, dlje časa uporabne. Pri projektu **MIRAGE – Moving Target Defense for Mission-Critical Digital Infrastructure** želimo to prednost zmanjšati. Za uporabnika naj bo storitev predvidljiva, za napadalca pa naj bo infrastruktura v ozadju premična tarča.

## Moving Target Defense – od statične k dinamični zaščiti

Pri pristopu _Moving Target Defense_ (MTD) oziroma obrambi s premično tarčo sistem načrtno spreminja svojo konfiguracijo. S tem se spreminja tudi njegova napadalna površina. Informacije o prejšnjem stanju hitreje zastarajo, časovno okno, v katerem bi jih bilo mogoče uporabiti za napad, pa se skrajša.

![V treh časovnih trenutkih ostaja razporeditev aplikacijskih instanc zgoraj enaka, spodaj pa se spreminja. Vstopna točka storitve ostaja v obeh primerih ista.](/images/insights/citadel-mirage-moving-target-defense/mtd-sl.png)

_Ista storitev v treh časovnih trenutkih. Obarvani šestkotniki ponazarjajo aktivne instance aplikacije, do katerih uporabniki dostopajo prek stalne vstopne točke._

Sprememba konfiguracije sama po sebi ne odpravi ranljivosti. Dinamična zaščita zato dopolnjuje redno posodabljanje programske opreme, nadzor dostopa in spremljanje varnostnih dogodkov.

## Kubernetes kot temelj dinamične kibernetske zaščite

Pri razvoju rešitev za Kubernetes že danes izkoriščamo dejstvo, da je življenjski cikel storitve lahko precej daljši od življenjskega cikla posameznega vsebnika. Ko se obremenitev poveča, lahko Kubernetes zažene dodatne instance aplikacije. Ob nadgradnji lahko stare postopoma zamenja z novimi. V obeh primerih odjemalci še naprej uporabljajo isti naslov storitve.

**V projektu MIRAGE bomo to lastnost oblačnih arhitektur izkoristili kot aktivni varnostni mehanizem.** Rešitev bomo zasnovali neposredno za Kubernetes in jo oprli na njegov deklarativni model upravljanja. V tem modelu opišemo želeno stanje sistema, krmilniki pa dejansko stanje nenehno primerjajo z želenim in usklajujejo razlike.

Kaj to pomeni v praksi? Predstavljajmo si mikrostoritev, ki pravkar obdeluje zahtevek. Čeprav se je nadomestna instanca že zagnala, morda še ni vzpostavila povezave s podatkovno zbirko in še ne more sprejemati prometa. Hkrati mora prvotna instanca dokončati obdelavo zahtevka, preden jo lahko varno ustavimo. Pri storitvah, ki hranijo stanje, moramo poskrbeti še za konsistentnost podatkov.

Pri več deset medsebojno odvisnih mikrostoritvah lahko zamuda v eni storitvi vpliva na celoten poslovni proces. Zato bomo pri načrtovanju sprememb upoštevali odvisnosti med storitvami, njihovo pripravljenost za prevzem prometa in razpoložljive zmogljivosti. Pri tem bomo gradili na izkušnjah, ki smo jih v Sunesisu pridobili z razvojem platforme **Kumuluz** in porazdeljenih informacijskih sistemov.

## Preizkus v evropski kritični infrastrukturi

Rešitev MIRAGE bomo predstavili in preizkusili v operativnem okolju kritične infrastrukture. Pri tem nas bo zanimalo, kako učinkovito lahko spreminjamo napadalno površino in kako te spremembe vplivajo na odzivne čase, razpoložljivost storitev in uspešno izvedbo poslovnih procesov.

Projekt se navezuje na evropske zahteve glede odpornosti kritičnih subjektov (direktiva **CER**), kibernetske varnosti (direktiva **NIS2**) in digitalne operativne odpornosti finančnega sektorja (uredba **DORA**).

Naš cilj je, da dinamična zaščita postane sestavni del oblačne platforme, tako kot sta danes samodejno prilagajanje zmogljivosti in okrevanje po napakah.

![CITADEL – projekt sofinancira Evropska unija. Izražena stališča so stališča avtorjev in ne odražajo nujno stališč Evropske unije ali Evropskega sveta za inovacije in Izvajalske agencije za MSP (EISMEA). Zanje nista odgovorna niti Evropska unija niti organ, ki dodeljuje sredstva.](/images/insights/citadel-mirage-moving-target-defense/citadel-eu.png)
