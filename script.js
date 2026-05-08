/* ====================================== */
/* PRODUCT DATABASE */
/* ====================================== */

const products = [
  {
    "form": "SOLUTION FOR INFUSION",
    "brand": "0.18% SODIUM CHLORIDE & 5% DEXTROSE 0.18/5 % W/V SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "SODIUM CHLORIDE + DEXTROSE"
  },
  {
    "form": "SOLUTION FOR INFUSION",
    "brand": "0.45% W/V SODIUM CHLORIDE 0.45 % W/V SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "SODIUM CHLORIDE"
  },
  {
    "form": "SOLUTION FOR INFUSION",
    "brand": "0.9% SODIUM CHLORIDE 0.9 % W/V SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "SODIUM CHLORIDE"
  },
  {
    "form": "IRRIGATION SOLUTION",
    "brand": "0.9% SODIUM CHLORIDE FOR IRRIGATION USP 0.9 % W/V IRRIGATION SOLUTION",
    "route": "TOPICAL",
    "substance": "SODIUM CHLORIDE"
  },
  {
    "form": "IRRIGATION SOLUTION",
    "brand": "0.9% SODIUM CHLORIDE FOR IRRIGATION USP 0.9 %W/V IRRIGATION SOLUTION",
    "route": "TOPICAL",
    "substance": "SODIUM CHLORIDE"
  },
  {
    "form": "SOLUTION FOR INFUSION",
    "brand": "0.9% SODIUM CHLORIDE INFUSION 0.9 %W/V SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "SODIUM CHLORIDE"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "0.9% SODIUM CHLORIDE INJECTION BP 0.9 % W/V SOLUTION FOR INJECTION",
    "route": "IV",
    "substance": "SODIUM CHLORIDE"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "0.9% SODIUM CHLORIDE INJECTION USP 0.9 % W/V SOLUTION FOR INJECTION",
    "route": "IV",
    "substance": "SODIUM CHLORIDE"
  },
  {
    "form": "IRRIGATION SOLUTION",
    "brand": "0.9% SODIUM CHLORIDE IRRIGATION BP 0.9 % IRRIGATION SOLUTION",
    "route": "TOPICAL",
    "substance": "SODIUM CHLORIDE"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "1% LIDOCAINE HCL 1 % W/V SOLUTION FOR INJECTION",
    "route": "IM/SC",
    "substance": "LIDOCAINE HCL"
  },
  {
    "form": "IRRIGATION SOLUTION",
    "brand": "1.5% GLYCINE IRRIGATION SOLUTION BP 1.5 % W/V IRRIGATION SOLUTION",
    "route": "TOPICAL",
    "substance": "GLYCINE (AMINO ACETIC ACID)"
  },
  {
    "form": "SOLUTION FOR INFUSION",
    "brand": "10 % W/V DEXTROSE INTRAVENOUS INFUSION  10 % W/V SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "DEXTROSE MONOHYDRATE"
  },
  {
    "form": "SOLUTION FOR INFUSION",
    "brand": "10% CALCIUM CHLORIDE 10 % W/V  SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "CALCIUM CHLORIDE"
  },
  {
    "form": "SOLUTION FOR INFUSION",
    "brand": "10% DEXTRAN 40 IV INFUSION IN 0.9%W/V SODIUM CHLORIDE IV INFUSION 10/0.9 % W/V SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "DEXTRAN 40 + SODIUM CHLORIDE"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "10% MAGNESIUM SULPHATE INJECTION USP 10 % W/V SOLUTION FOR INJECTION",
    "route": "IV/IM",
    "substance": "MAGNESIUM SULPHATE"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "10% W/V CALCIUM GLUCONATE INJECTION 10 % W/V SOLUTION FOR INJECTION",
    "route": "IV/IM",
    "substance": "CALCIUM GLUCONATE"
  },
  {
    "form": "SOLUTION FOR INFUSION",
    "brand": "10% W/V DEXTRAN 40 IN 5% W/V DEXTROSE IV INFUSION 10/5 % W/V SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "DEXTRAN 40 + DEXTROSE"
  },
  {
    "form": "SOLUTION FOR INFUSION",
    "brand": "15% POTASSIUM CHLORIDE 15 % W/V SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "POTASSIUM CHLORIDE"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "2% LIDOCAINE HCL 2 % SOLUTION FOR INJECTION",
    "route": "IM/SC",
    "substance": "LIDOCAINE HCL"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "2% LIDOCAINE HCL 2 % W/V SOLUTION FOR INJECTION",
    "route": "IV/IM/SC",
    "substance": "LIDOCAINE HCL"
  },
  {
    "form": "SOLUTION FOR INFUSION",
    "brand": "20% MANNITOL IV INFUSION 20 % W/V SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "MANNITOL"
  },
  {
    "form": "SOLUTION FOR INFUSION",
    "brand": "20% W/V DEXTROSE INTRAVENOUS INFUSION 0.2 W/V SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "DEXTROSE MONOHYDRATE"
  },
  {
    "form": "SOLUTION FOR INFUSION",
    "brand": "3% SODIUM CHLORIDE IV INFUSION 3 % W/V SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "SODIUM CHLORIDE"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "3V 100/100/1 MG/3ML SOLUTION FOR INJECTION",
    "route": "IM",
    "substance": "THIAMINE HCL + PYRIDOXINE HCL + CYANOCOBALAMIN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "3V 100/200/0.2 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "THIAMINE HCL + PYRIDOXINE HCL + CYANOCOBALAMIN"
  },
  {
    "form": "SOLUTION FOR INFUSION",
    "brand": "5% DEXTROSE 5 % SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "DEXTROSE MONOHYDRATE"
  },
  {
    "form": "SOLUTION FOR INFUSION",
    "brand": "5% DEXTROSE IN 0.18% SODIUM CHLORIDE 5/0.18 % W/V SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "DEXTROSE MONOHYDRATE + SODIUM CHLORIDE"
  },
  {
    "form": "SOLUTION FOR INFUSION",
    "brand": "5% DEXTROSE IN 0.45% SODIUM CHLORIDE 5/0.45 % W/V SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "DEXTROSE MONOHYDRATE + SODIUM CHLORIDE"
  },
  {
    "form": "SOLUTION FOR INFUSION",
    "brand": "5% DEXTROSE IN 0.9% W/V SODIUM CHLORIDE 5/0.9 % W/V SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "DEXTROSE MONOHYDRATE + SODIUM CHLORIDE"
  },
  {
    "form": "SOLUTION FOR INFUSION",
    "brand": "50% DEXTROSE 50 % SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "DEXTROSE MONOHYDRATE"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "50% MAGNESIUM SULPHATE INJECTION USP 50 % W/V SOLUTION FOR INJECTION",
    "route": "IV/IM",
    "substance": "MAGNESIUM SULPHATE"
  },
  {
    "form": "SOLUTION FOR INFUSION",
    "brand": "50% W/V DEXTROSE INTRAVENOUS INFUSION 0.5 W/V SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "DEXTROSE MONOHYDRATE"
  },
  {
    "form": "CONCENTRATE FOR SOLUTION FOR INFUSION",
    "brand": "5-FLUOROURACIL EBEWE 1000/20 MG/ML CONCENTRATE FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "FLUOROURACIL"
  },
  {
    "form": "SOLUTION FOR INFUSION",
    "brand": "8.4% SODIUM BICARBONATE IV INFUSION BP 8.4 % W/V SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "SODIUM BICARBONATE"
  },
  {
    "form": "SOLUTION FOR INFUSION",
    "brand": "8.4% W/V SODIUM BICARBONATE 8.4 %W/V SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "SODIUM BICARBONATE"
  },
  {
    "form": "SOLUTION FOR INFUSION",
    "brand": "9 % W/V SODIUM CHLORIDE INTRAVENOUS SOLUTION  0.9 % W/V SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "SODIUM CHLORIDE"
  },
  {
    "form": "POWDER AND SOLVENT FOR PROLONGED RELEASE SUSPENSION FOR INJECTION",
    "brand": "ABILIFY MAINTENA 400 MG POWDER AND SOLVENT FOR PROLONGED RELEASE SUSPENSION FOR INJECTION",
    "route": "IM",
    "substance": "ARIPIPRAZOLE"
  },
  {
    "form": "TABLET",
    "brand": "ABIRAPRO 250 MG TABLET",
    "route": "ORAL",
    "substance": "ABIRATERONE ACETATE"
  },
  {
    "form": "TABLET",
    "brand": "ABIRAPRO 500 MG TABLET",
    "route": "ORAL",
    "substance": "ABIRATERONE ACETATE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "ABIRASTAD 250 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ABIRATERONE ACETATE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "ABIRASTAD 500 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ABIRATERONE ACETATE"
  },
  {
    "form": "TABLET",
    "brand": "ABIRATERONE ACETATE 250 MG TABLET",
    "route": "ORAL",
    "substance": "ABIRATERONE ACETATE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "ABIRATERONE SPC 250 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ABIRATERONE ACETATE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "ABIRATRED 250 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ABIRATERONE ACETATE"
  },
  {
    "form": "TABLET",
    "brand": "ABREMIA 250 MG TABLET",
    "route": "ORAL",
    "substance": "ABIRATERONE ACETATE"
  },
  {
    "form": "POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "brand": "ABRYSVO   POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "route": "IM",
    "substance": "AFTER RECONSTITUTION, ONE DOSE (0.5 ML) CONTAINS:\nRSV SUBGROUP A STABILISED PREFUSION F ANTIGEN 60 MICROGRAMS\nRSV SUBGROUP B STABILISED PREFUSION F ANTIGEN  60 MICROGRAMS"
  },
  {
    "form": "SUBLINGUAL TABLET",
    "brand": "ABSTRAL 100 MCG SUBLINGUAL TABLET",
    "route": "ORAL",
    "substance": "FENTANYL CITRATE"
  },
  {
    "form": "SUBLINGUAL TABLET",
    "brand": "ABSTRAL 200 MCG SUBLINGUAL TABLET",
    "route": "ORAL",
    "substance": "FENTANYL CITRATE"
  },
  {
    "form": "SUBLINGUAL TABLET",
    "brand": "ABSTRAL 400 MCG SUBLINGUAL TABLET",
    "route": "ORAL",
    "substance": "FENTANYL CITRATE"
  },
  {
    "form": "EFFERVESCENT TABLET",
    "brand": "ACC LONG 600 MG EFFERVESCENT TABLET",
    "route": "ORAL",
    "substance": "ACETYLCYSTEINE"
  },
  {
    "form": "TABLET",
    "brand": "ACETAB 25 MG TABLET",
    "route": "ORAL",
    "substance": "CAPTOPRIL"
  },
  {
    "form": "ORAL SOLUTION",
    "brand": "ACETAB 5 MG/5ML ORAL SOLUTION",
    "route": "ORAL",
    "substance": "CAPTOPRIL"
  },
  {
    "form": "TABLET",
    "brand": "ACETAB 50 MG TABLET",
    "route": "ORAL",
    "substance": "CAPTOPRIL"
  },
  {
    "form": "TABLET",
    "brand": "ACETAZOLAMIDE 250 MG TABLET",
    "route": "ORAL",
    "substance": "ACETAZOLAMIDE"
  },
  {
    "form": "SOLUTION FOR INFUSION",
    "brand": "ACETYLCYSTEIN 200MG/ML INJECTION 200 MG/ML SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "ACETYLCYSTEINE"
  },
  {
    "form": "CAPSULE",
    "brand": "ACILOC 20 MG CAPSULE",
    "route": "ORAL",
    "substance": "OMEPRAZOLE"
  },
  {
    "form": "CAPSULE",
    "brand": "ACILOC 40 MG CAPSULE",
    "route": "ORAL",
    "substance": "OMEPRAZOLE"
  },
  {
    "form": "SOLUTION FOR INFUSION",
    "brand": "ACLASTA 5 MG/100ML SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "ZOLEDRONIC ACID"
  },
  {
    "form": "TABLET",
    "brand": "ACLORAN 16/10 MG TABLET",
    "route": "ORAL",
    "substance": "CANDESARTAN CILEXETIL + AMLODIPINE BESYLATE"
  },
  {
    "form": "TABLET",
    "brand": "ACLORAN 16/5 MG TABLET",
    "route": "ORAL",
    "substance": "CANDESARTAN CILEXETIL + AMLODIPINE BESYLATE"
  },
  {
    "form": "HARD CAPSULE",
    "brand": "ACLORAN PLUS 16/10/12.5 MG HARD CAPSULE",
    "route": "ORAL",
    "substance": "CANDESARTAN CILEXETIL + AMLODIPINE BESYLATE + HYDROCHLOROTHIAZIDE"
  },
  {
    "form": "HARD CAPSULE",
    "brand": "ACLORAN PLUS 16/5/12.5 MG HARD CAPSULE",
    "route": "ORAL",
    "substance": "CANDESARTAN CILEXETIL + AMLODIPINE BESYLATE + HYDROCHLOROTHIAZIDE"
  },
  {
    "form": "CREAM",
    "brand": "ACRETIN 0.025 % CREAM",
    "route": "TOPICAL",
    "substance": "TRETINOIN"
  },
  {
    "form": "CREAM",
    "brand": "ACRETIN 0.05 % CREAM",
    "route": "TOPICAL",
    "substance": "TRETINOIN"
  },
  {
    "form": "GEL",
    "brand": "ACRETIN C 1.2/0.025 % GEL",
    "route": "TOPICAL",
    "substance": "CLINDAMYCIN PHOSPHATE+TRETINOIN"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "ACTEMRA 162 MG/0.9ML SOLUTION FOR INJECTION",
    "route": "SC",
    "substance": "TOCILIZUMAB"
  },
  {
    "form": "CONCENTRATE FOR SOLUTION FOR INFUSION",
    "brand": "ACTEMRA 200 MG/10ML CONCENTRATE FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "TOCILIZUMAB"
  },
  {
    "form": "CONCENTRATE FOR SOLUTION FOR INFUSION",
    "brand": "ACTEMRA 400 MG/20ML CONCENTRATE FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "TOCILIZUMAB"
  },
  {
    "form": "CONCENTRATE FOR SOLUTION FOR INFUSION",
    "brand": "ACTEMRA 80 MG/4ML CONCENTRATE FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "TOCILIZUMAB"
  },
  {
    "form": "SYRUP",
    "brand": "ACTILOR 2.5 MG/5ML SYRUP",
    "route": "ORAL",
    "substance": "DESLORATADINE"
  },
  {
    "form": "TABLET",
    "brand": "ACTILOR 5 MG TABLET",
    "route": "ORAL",
    "substance": "DESLORATADINE"
  },
  {
    "form": "POWDER AND SOLVENT FOR SOLUTION FOR INJECTION/INFUSION",
    "brand": "ACTILYSE 50 MG POWDER AND SOLVENT FOR SOLUTION FOR INJECTION/INFUSION",
    "route": "IV",
    "substance": "ALTEPLASE"
  },
  {
    "form": "TABLET",
    "brand": "ACTINE 20 20 MG TABLET",
    "route": "ORAL",
    "substance": "BILASTINE"
  },
  {
    "form": "TABLET",
    "brand": "ACTOS 15 MG TABLET",
    "route": "ORAL",
    "substance": "PIOGLITAZONE HCL"
  },
  {
    "form": "TABLET",
    "brand": "ACTOS 30 MG TABLET",
    "route": "ORAL",
    "substance": "PIOGLITAZONE HCL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "ACTOSMET 15/850 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "PIOGLITAZONE + METFORMIN HCL"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "ACTRAPID 100 IU/ML SOLUTION FOR INJECTION",
    "route": "SC/IV",
    "substance": "INSULIN HUMAN (RDNA)"
  },
  {
    "form": "CONCENTRATE FOR SOLUTION FOR INFUSION",
    "brand": "ACURA 100 MG/4ML CONCENTRATE FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "BEVACIZUMAB"
  },
  {
    "form": "CONCENTRATE FOR SOLUTION FOR INFUSION",
    "brand": "ACURA 400 MG/16ML CONCENTRATE FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "BEVACIZUMAB"
  },
  {
    "form": "EYE DROPS",
    "brand": "ACUVAIL 0.45 % EYE DROPS",
    "route": "OPHTHALMIC",
    "substance": "KETOROLAC TROMETHAMINE"
  },
  {
    "form": "SUSPENSION FOR INJECTION",
    "brand": "ADACEL   SUSPENSION FOR INJECTION",
    "route": "IM",
    "substance": "EACH SINGLE DOSE (0.5ML) CONTAINS: 5 LF TETANUS TOXOID + 2 LF DIPHTHERIA TOXOID + ACELLULAR PERTUSSIS (2.5 ΜCG PERTUSSIS TOXOID + 5 ΜCG FILAMENTOUS HAEMAGGLUTININ + 3 ΜCG PERTACTIN + 5 ΜCG FIMBRIAE TYPES 2 AND 3)"
  },
  {
    "form": "SUSPENSION FOR INJECTION",
    "brand": "ADACEL 0.5 ML SUSPENSION FOR INJECTION",
    "route": "IM",
    "substance": "1 VACCINE DOSE (0.5ML) CONTAINS: ≥2 IU (2 LF) DIPHTHERIA TOXOID, ≥20 IU (5 LF) TETANUS TOXOID, 2.5 µG PERTUSSIS TOXOID, 5 µG FILAMENTOUS HEMAGGLUTININ, 3 µG PERTACTIN, AND 5 µG FIMBRIAE TYPES 2 AND 3, ADSORBED ON 1.5 MG ALUMINUM PHOSPHATE (EQUIVALENT TO 0.33 MG AL³⁺)"
  },
  {
    "form": "CONCENTRATE FOR SOLUTION FOR INFUSION",
    "brand": "ADAKVEO 10 MG/ML CONCENTRATE FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "CRIZANLIZUMAB"
  },
  {
    "form": "PROLONGED RELEASE TABLET",
    "brand": "ADALAT LA 30 MG PROLONGED RELEASE TABLET",
    "route": "ORAL",
    "substance": "NIFEDIPINE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "ADAZIO 100 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "QUETIAPINE FUMARATE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "ADAZIO 200 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "QUETIAPINE FUMARATE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "ADAZIO 25 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "QUETIAPINE FUMARATE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "ADAZIO 300 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "QUETIAPINE FUMARATE"
  },
  {
    "form": "POWDER FOR CONCENTRATE FOR SOLUTION FOR INFUSION",
    "brand": "ADCETRIS 50 MG POWDER FOR CONCENTRATE FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "BRENTUXIMAB VEDOTIN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "ADEMPAS 0.5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "RIOCIGUAT"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "ADEMPAS 1 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "RIOCIGUAT"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "ADEMPAS 1.5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "RIOCIGUAT"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "ADEMPAS 2 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "RIOCIGUAT"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "ADEMPAS 2.5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "RIOCIGUAT"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "ADENOCOR 6 MG/2ML SOLUTION FOR INJECTION",
    "route": "IV",
    "substance": "ADENOSINE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "ADENURIC 80 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "FEBUXOSTAT"
  },
  {
    "form": "ORAL DROPS",
    "brand": "ADOL 100 MG/ML ORAL DROPS",
    "route": "ORAL",
    "substance": "PARACETAMOL"
  },
  {
    "form": "ORAL SUSPENSION",
    "brand": "ADOL 120 MG/5ML ORAL SUSPENSION",
    "route": "ORAL",
    "substance": "PARACETAMOL"
  },
  {
    "form": "SYRUP",
    "brand": "ADOL 120 MG/5ML SYRUP",
    "route": "ORAL",
    "substance": "PARACETAMOL"
  },
  {
    "form": "SUPPOSITORY",
    "brand": "ADOL 125 MG SUPPOSITORY",
    "route": "RECTAL",
    "substance": "PARACETAMOL"
  },
  {
    "form": "SUPPOSITORY",
    "brand": "ADOL 250 MG SUPPOSITORY",
    "route": "RECTAL",
    "substance": "PARACETAMOL"
  },
  {
    "form": "ORAL SUSPENSION",
    "brand": "ADOL 250 MG/5ML ORAL SUSPENSION",
    "route": "ORAL",
    "substance": "PARACETAMOL"
  },
  {
    "form": "CAPLET",
    "brand": "ADOL 500 MG CAPLET",
    "route": "ORAL",
    "substance": "PARACETAMOL"
  },
  {
    "form": "SUPPOSITORY",
    "brand": "ADOL 500 MG SUPPOSITORY",
    "route": "RECTAL",
    "substance": "PARACETAMOL"
  },
  {
    "form": "SYRUP",
    "brand": "ADOL COLD & FLU 120/15/2 MG/5ML SYRUP",
    "route": "ORAL",
    "substance": "PARACETAMOL + CHLORPHENIRAMINE MALEATE + PSEUDOEPHEDRINE"
  },
  {
    "form": "CAPLET",
    "brand": "ADOL EXTRA 500/65 MG CAPLET",
    "route": "ORAL",
    "substance": "PARACETAMOL + CAFFEINE"
  },
  {
    "form": "TABLET",
    "brand": "ADOL ONE 1 G TABLET",
    "route": "ORAL",
    "substance": "PARACETAMOL"
  },
  {
    "form": "CAPLET",
    "brand": "ADOL PM 325/25 MG CAPLET",
    "route": "ORAL",
    "substance": "PARACETAMOL + DIPHENHYDRAMINE HCL"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "ADRENALIINE INJECTION/DEMO 1 MG/ML SOLUTION FOR INJECTION",
    "route": "IV/IM/SC",
    "substance": "ADRENALINE ACID TARTRATE"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "ADRENALINE (EPINEPHRINE) INJECTION 1:10,000 0.1 MG/ML SOLUTION FOR INJECTION",
    "route": "IV/IO/ET",
    "substance": "ADRENALINE ACID TARTRATE"
  },
  {
    "form": "SUSPENSION FOR INJECTION",
    "brand": "ADSORBED TETANUS VACCINE BP   SUSPENSION FOR INJECTION",
    "route": "IM",
    "substance": "TETANUS TOXID ≥ 5LF (≥ 40IU)"
  },
  {
    "form": "PROLONGED RELEASE CAPSULE",
    "brand": "ADVAGRAF 0.5 MG PROLONGED RELEASE CAPSULE",
    "route": "ORAL",
    "substance": "TACROLIMUS"
  },
  {
    "form": "PROLONGED RELEASE CAPSULE",
    "brand": "ADVAGRAF 1 MG PROLONGED RELEASE CAPSULE",
    "route": "ORAL",
    "substance": "TACROLIMUS"
  },
  {
    "form": "PROLONGED RELEASE CAPSULE",
    "brand": "ADVAGRAF 3 MG PROLONGED RELEASE CAPSULE",
    "route": "ORAL",
    "substance": "TACROLIMUS"
  },
  {
    "form": "PROLONGED RELEASE CAPSULE",
    "brand": "ADVAGRAF 5 MG PROLONGED RELEASE CAPSULE",
    "route": "ORAL",
    "substance": "TACROLIMUS"
  },
  {
    "form": "CREAM",
    "brand": "ADVANTAN 0.1 %W/W CREAM",
    "route": "TOPICAL",
    "substance": "METHYLPREDNISOLONE ACEPONATE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "ADVAQUIN 500 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "LEVOFLOXACIN"
  },
  {
    "form": "POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "brand": "ADVATE 1000 IU POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "route": "IV",
    "substance": "OCTOCOG ALFA (RECOMBINAT COAGULATION FACTOR VIII)"
  },
  {
    "form": "POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "brand": "ADVATE 250 IU POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "route": "IV",
    "substance": "OCTOCOG ALFA (RECOMBINAT COAGULATION FACTOR VIII)"
  },
  {
    "form": "POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "brand": "ADVATE 500 IU POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "route": "IV",
    "substance": "OCTOCOG ALFA (RECOMBINAT COAGULATION FACTOR VIII)"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "ADVIL 200 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "IBUPROFEN"
  },
  {
    "form": "TABLET",
    "brand": "ADVIL COLD AND SINUS 200/30 MG TABLET",
    "route": "ORAL",
    "substance": "IBUPROFEN + PSEUDOEPHEDRINE HCL"
  },
  {
    "form": "CAPSULE",
    "brand": "ADVIL LIQUI-GELS 200 MG CAPSULE",
    "route": "ORAL",
    "substance": "IBUPROFEN"
  },
  {
    "form": "POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "brand": "ADYNOVATE 1000 IU/5ML POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "route": "IV",
    "substance": "RURIOCTOCOG ALFA PEGOL (PEGYLATED RECOMBINAT HUMAN COAGULATION FACTOR VIII)"
  },
  {
    "form": "POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "brand": "ADYNOVATE 250 IU/5ML POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "route": "IV",
    "substance": "RURIOCTOCOG ALFA PEGOL (PEGYLATED RECOMBINAT HUMAN COAGULATION FACTOR VIII)"
  },
  {
    "form": "POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "brand": "ADYNOVATE 500 IU/5ML POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "route": "IV",
    "substance": "RURIOCTOCOG ALFA PEGOL (PEGYLATED RECOMBINAT HUMAN COAGULATION FACTOR VIII)"
  },
  {
    "form": "GEL",
    "brand": "ADZOY 0.1%/2.5% 0.1/2.5 % GEL",
    "route": "TOPICAL",
    "substance": "ADAPALENE + BENZOYL PEROXIDE"
  },
  {
    "form": "GEL",
    "brand": "ADZOY 0.3%/2.5% 0.3/2.5 % GEL",
    "route": "TOPICAL",
    "substance": "ADAPALENE + BENZOYL PEROXIDE"
  },
  {
    "form": "MODIFIED RELEASE TABLET",
    "brand": "AERINAZE 2.5/120 MG MODIFIED RELEASE TABLET",
    "route": "ORAL",
    "substance": "DESLORATADINE + PSEUDOEPHEDRINE SULFATE"
  },
  {
    "form": "ORAL SOLUTION",
    "brand": "AERIUS 0.5 MG/ML ORAL SOLUTION",
    "route": "ORAL",
    "substance": "DESLORATADINE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "AERIUS 5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "DESLORATADINE"
  },
  {
    "form": "INHALATION SOLUTION",
    "brand": "AERRANE 100 % INHALATION SOLUTION",
    "route": "INHALATION",
    "substance": "ISOFLURANE"
  },
  {
    "form": "TABLET",
    "brand": "AFINITOR 10 MG TABLET",
    "route": "ORAL",
    "substance": "EVEROLIMUS"
  },
  {
    "form": "TABLET",
    "brand": "AFINITOR 5 MG TABLET",
    "route": "ORAL",
    "substance": "EVEROLIMUS"
  },
  {
    "form": "POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "brand": "AFSTYLA  1000 IU POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "route": "IV",
    "substance": "LONOCTOCOG ALFA"
  },
  {
    "form": "POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "brand": "AFSTYLA  2000 IU POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "route": "IV",
    "substance": "LONOCTOCOG ALFA"
  },
  {
    "form": "POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "brand": "AFSTYLA  250 IU POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "route": "IV",
    "substance": "LONOCTOCOG ALFA"
  },
  {
    "form": "POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "brand": "AFSTYLA  3000 IU POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "route": "IV",
    "substance": "LONOCTOCOG ALFA"
  },
  {
    "form": "POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "brand": "AFSTYLA  500 IU POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "route": "IV",
    "substance": "LONOCTOCOG ALFA"
  },
  {
    "form": "CONCENTRATE FOR SOLUTION FOR INFUSION",
    "brand": "AGGRASTAT 0.25 MG/ML CONCENTRATE FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "TIROFIBAN"
  },
  {
    "form": "GRANULES",
    "brand": "AGIOLAX   GRANULES",
    "route": "ORAL",
    "substance": "ISPAGHULA HUSKS 0.11G + ISPAGHULA SEEDS 2.6G + TINNEVELLY SENNA PODS 0.34-0.66G"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "AGOUT 40 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "FEBUXOSTAT"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "AGOUT 80 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "FEBUXOSTAT"
  },
  {
    "form": "SOLUTION FOR INJECTION IN PRE-FILLED PEN",
    "brand": "AIMOVIG 70 MG/ML SOLUTION FOR INJECTION IN PRE-FILLED PEN",
    "route": "SC",
    "substance": "ERENUMAB"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "AIRFAST 10 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "MONTELUKAST SODIUM"
  },
  {
    "form": "CHEWABLE TABLET",
    "brand": "AIRFAST 4 MG CHEWABLE TABLET",
    "route": "ORAL",
    "substance": "MONTELUKAST SODIUM"
  },
  {
    "form": "CHEWABLE TABLET",
    "brand": "AIRFAST 5 MG CHEWABLE TABLET",
    "route": "ORAL",
    "substance": "MONTELUKAST SODIUM"
  },
  {
    "form": "GRANULES",
    "brand": "AIRFAST PEDIATRICS 4 MG GRANULES",
    "route": "ORAL",
    "substance": "MONTELUKAST SODIUM"
  },
  {
    "form": "PRESSURISED INHALATION, SUSPENSION",
    "brand": "AIRSUPRA 90/80 MCG PRESSURISED INHALATION, SUSPENSION",
    "route": "INHALATION",
    "substance": "ALBUTEROL + BUDESONIDE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "AIRTAL 100 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ACECLOFENAC"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "AKEEGA 100/500 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "NIRAPARIB + ABIRATERONE ACETATE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "AKEEGA 50/500 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "NIRAPARIB + ABIRATERONE ACETATE"
  },
  {
    "form": "TABLET",
    "brand": "AKFOLIC 5 MG TABLET",
    "route": "ORAL",
    "substance": "FOLIC ACID"
  },
  {
    "form": "TABLET",
    "brand": "AKTHYOD 5 MG TABLET",
    "route": "ORAL",
    "substance": "CARBIMAZOLE"
  },
  {
    "form": "HARD CAPSULE",
    "brand": "AKYNZEO 300/0.5 MG HARD CAPSULE",
    "route": "ORAL",
    "substance": "NETUPITANT + PALONOSETRON"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "ALADIN 100 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "SILDENAFIL CITRATE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "ALADIN 25 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "SILDENAFIL CITRATE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "ALADIN 50 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "SILDENAFIL CITRATE"
  },
  {
    "form": "ORAL SUSPENSION",
    "brand": "ALBENDA 100 MG/5ML ORAL SUSPENSION",
    "route": "ORAL",
    "substance": "ALBENDAZOLE"
  },
  {
    "form": "TABLET",
    "brand": "ALBENDA 200 MG TABLET",
    "route": "ORAL",
    "substance": "ALBENDAZOLE"
  },
  {
    "form": "SOLUTION FOR INFUSION",
    "brand": "ALBUNORM 20% 200 G/L SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "HUMAN PLASMA PROTEIN 200 G/L OF  WHICH AT LEAST 96% IS HUMAN ALBUMIN"
  },
  {
    "form": "SOLUTION FOR INFUSION",
    "brand": "ALBUNORM 5% 50 G/L SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "HUMAN PLASMA PROTEIN 50 G/L OF  WHICH AT LEAST 96% IS HUMAN ALBUMIN"
  },
  {
    "form": "SOLUTION FOR INFUSION",
    "brand": "ALBUREL 20 % SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "HUMAN ALBUMIN"
  },
  {
    "form": "SOLUTION FOR INFUSION",
    "brand": "ALBUREX 20 % SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "HUMAN ALBUMIN"
  },
  {
    "form": "TABLET",
    "brand": "ALDACTONE 100 MG TABLET",
    "route": "ORAL",
    "substance": "SPIRONOLACTONE"
  },
  {
    "form": "TABLET",
    "brand": "ALDACTONE 25 MG TABLET",
    "route": "ORAL",
    "substance": "SPIRONOLACTONE"
  },
  {
    "form": "CREAM",
    "brand": "ALDARA 5 % CREAM",
    "route": "TOPICAL",
    "substance": "IMIQUIMOD"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "ALDOMET 250 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "METHYLDOPA"
  },
  {
    "form": "CAPSULE",
    "brand": "ALECENSA 150 MG CAPSULE",
    "route": "ORAL",
    "substance": "ALECTINIB"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "ALEVE 220 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "NAPROXEN"
  },
  {
    "form": "CREAM",
    "brand": "ALFACORT 1 % W/W CREAM",
    "route": "TOPICAL",
    "substance": "HYDROCORTISONE"
  },
  {
    "form": "OINTMENT",
    "brand": "ALFACORT 1 % W/W OINTMENT",
    "route": "TOPICAL",
    "substance": "HYDROCORTISONE"
  },
  {
    "form": "PROLONGED RELEASE TABLET",
    "brand": "ALFOSIN XR 10 MG  PROLONGED RELEASE TABLET",
    "route": "ORAL",
    "substance": "ALFUZOSIN HCL"
  },
  {
    "form": "CAPSULE",
    "brand": "ALFOXAN 250 MG CAPSULE",
    "route": "ORAL",
    "substance": "MEFENAMIC ACID"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "ALFOXAN 500 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "MEFENAMIC ACID"
  },
  {
    "form": "SOLUTION FOR INFUSION",
    "brand": "ALGOCIT 10 MG/ML SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "PARACETAMOL"
  },
  {
    "form": "POWDER FOR CONCENTRATE FOR SOLUTION FOR INFUSION",
    "brand": "ALIMTA 500 MG POWDER FOR CONCENTRATE FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "PEMETREXED"
  },
  {
    "form": "NASAL SPRAY",
    "brand": "ALIVIO 0.05 % NASAL SPRAY",
    "route": "NASAL",
    "substance": "MOMETASONE FUROATE"
  },
  {
    "form": "EFFERVESCENT GRANULES",
    "brand": "ALKA-UR 0.72/1.76/0.89/0.63 G EFFERVESCENT GRANULES",
    "route": "ORAL",
    "substance": "CITRIC ACID + SODIUM BICARBONATE + TARTARIC ACID + TRISODIUM CITRATE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "ALLAIR 10 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "MONTELUKAST SODIUM"
  },
  {
    "form": "CHEWABLE TABLET",
    "brand": "ALLAIR 4 MG CHEWABLE TABLET",
    "route": "ORAL",
    "substance": "MONTELUKAST SODIUM"
  },
  {
    "form": "CHEWABLE TABLET",
    "brand": "ALLAIR 5 MG CHEWABLE TABLET",
    "route": "ORAL",
    "substance": "MONTELUKAST SODIUM"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "ALLERCET 5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "LEVOCETIRIZINE DIHYDROCHLORIDE"
  },
  {
    "form": "TABLET",
    "brand": "ALLERFIN 4 MG TABLET",
    "route": "ORAL",
    "substance": "CHLORPHENIRAMINE MALEATE"
  },
  {
    "form": "SYRUP",
    "brand": "ALLERGETIN 2/30 MG/5ML SYRUP",
    "route": "ORAL",
    "substance": "CHLORPHENIRAMINE MALEATE + PSEUDOEPHEDRINE HCL"
  },
  {
    "form": "NASAL SPRAY",
    "brand": "ALLERGODIL 0.1 % NASAL SPRAY",
    "route": "NASAL",
    "substance": "AZELASTINE HCL"
  },
  {
    "form": "GEL",
    "brand": "ALMIRAL 1 % W/W GEL",
    "route": "TOPICAL",
    "substance": "DICLOFENAC SODIUM"
  },
  {
    "form": "ENTERIC COATED TABLET",
    "brand": "ALMIRAL 50 MG ENTERIC COATED TABLET",
    "route": "ORAL",
    "substance": "DICLOFENAC SODIUM"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "ALMIRAL 75 MG/3ML SOLUTION FOR INJECTION",
    "route": "IV/IM",
    "substance": "DICLOFENAC SODIUM"
  },
  {
    "form": "ORAL SUSPENSION",
    "brand": "ALOXAL 375/145 MG ORAL SUSPENSION",
    "route": "ORAL",
    "substance": "ALUMINIUM HYDROXIDE + MAGNESIUM OXIDE"
  },
  {
    "form": "ORAL SUSPENSION",
    "brand": "ALOXAL 375/145 MG/5ML ORAL SUSPENSION",
    "route": "ORAL",
    "substance": "ALUMINIUM HYDROXIDE + MAGNESIUM HYDROXIDE"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "ALOXI 0.075 MG/1.5ML SOLUTION FOR INJECTION",
    "route": "IV",
    "substance": "PALONOSETRON HCL"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "ALOXI 0.25 MG/5ML SOLUTION FOR INJECTION",
    "route": "IV",
    "substance": "PALONOSETRON HCL"
  },
  {
    "form": "EYE DROPS",
    "brand": "ALPHAGAN 0.2 % W/V  EYE DROPS",
    "route": "OPHTHALMIC",
    "substance": "BRIMONIDINE TARTRATE"
  },
  {
    "form": "OPHTHALMIC SOLUTION",
    "brand": "ALPHAGAN P 0.1 % OPHTHALMIC SOLUTION",
    "route": "OPHTHALMIC",
    "substance": "BRIMONIDINE TARTRATE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "ALUNBRIG 180 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "BRIGATINIB"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "ALUNBRIG 30 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "BRIGATINIB"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "ALUNBRIG 90 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "BRIGATINIB"
  },
  {
    "form": "ORAL SUSPENSION",
    "brand": "ALZENTAL 20 MG/ML ORAL SUSPENSION",
    "route": "ORAL",
    "substance": "ALBENDAZOLE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "ALZENTAL 200 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ALBENDAZOLE"
  },
  {
    "form": "TABLET",
    "brand": "AMARYL 1 MG TABLET",
    "route": "ORAL",
    "substance": "GLIMEPIRIDE"
  },
  {
    "form": "TABLET",
    "brand": "AMARYL 2 MG TABLET",
    "route": "ORAL",
    "substance": "GLIMEPIRIDE"
  },
  {
    "form": "TABLET",
    "brand": "AMARYL 3 MG TABLET",
    "route": "ORAL",
    "substance": "GLIMEPIRIDE"
  },
  {
    "form": "TABLET",
    "brand": "AMARYL 4 MG TABLET",
    "route": "ORAL",
    "substance": "GLIMEPIRIDE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "AMARYL M 2/500 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "GLIMEPIRIDE + METFORMIN HCL"
  },
  {
    "form": "PROLONGED RELEASE FILM COATED TABLET",
    "brand": "AMARYL M SR 2/500 MG PROLONGED RELEASE FILM COATED TABLET",
    "route": "ORAL",
    "substance": "GLIMEPIRIDE + METFORMIN HCL"
  },
  {
    "form": "SOLUTION FOR INFUSION",
    "brand": "AMBAFEN 4 MG/ML SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "IBUPROFEN"
  },
  {
    "form": "POWDER FOR CONCENTRATE FOR DISPERSION FOR INFUSION",
    "brand": "AMBISOME 50 MG POWDER FOR CONCENTRATE FOR DISPERSION FOR INFUSION",
    "route": "IV",
    "substance": "AMPHOTERICIN B"
  },
  {
    "form": "SYRUP",
    "brand": "AMBOLAR 15 MG/5ML SYRUP",
    "route": "ORAL",
    "substance": "AMBROXOL HCL"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "AMGEVITA 40 MG/0.4ML SOLUTION FOR INJECTION",
    "route": "SC",
    "substance": "ADALIMUMAB"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "AMICINE 500 MG/2 ML SOLUTION FOR INJECTION",
    "route": "IV/IM",
    "substance": "AMIKACIN SULFATE"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "AMIGUCIN 500 MG/2ML SOLUTION FOR INJECTION",
    "route": "IV/IM",
    "substance": "AMIKACIN SULFATE"
  },
  {
    "form": "DISPERSIBLE TABLET",
    "brand": "AMINGLU 200 MG DISPERSIBLE TABLET",
    "route": "ORAL",
    "substance": "CARGLUMIC ACID"
  },
  {
    "form": "TABLET",
    "brand": "AMINOR 5 MG TABLET",
    "route": "ORAL",
    "substance": "NORETHISTERONE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "AMIRAM 10 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "AMITRIPTYLINE HYDROCHLORIDE"
  },
  {
    "form": "ORAL SUSPENSION",
    "brand": "AMISTOP 5 MG/5ML ORAL SUSPENSION",
    "route": "ORAL",
    "substance": "DOMPERIDONE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "AMITRIPT 25 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "AMITRIPTYLINE HYDROCHLORIDE"
  },
  {
    "form": "TABLET",
    "brand": "AMLESSA 4/5 MG TABLET",
    "route": "ORAL",
    "substance": "PERINDOPRIL + AMLODIPINE"
  },
  {
    "form": "TABLET",
    "brand": "AMLESSA 8/10 MG TABLET",
    "route": "ORAL",
    "substance": "PERINDOPRIL + AMLODIPINE"
  },
  {
    "form": "TABLET",
    "brand": "AMLESSA 8/5 MG TABLET",
    "route": "ORAL",
    "substance": "PERINDOPRIL + AMLODIPINE"
  },
  {
    "form": "TABLET",
    "brand": "AMLO 10 10 MG TABLET",
    "route": "ORAL",
    "substance": "AMLODIPINE BESYLATE"
  },
  {
    "form": "TABLET",
    "brand": "AMLO 5 5 MG TABLET",
    "route": "ORAL",
    "substance": "AMLODIPINE BESYLATE"
  },
  {
    "form": "TABLET",
    "brand": "AMLOCARD 10 MG TABLET",
    "route": "ORAL",
    "substance": "AMLODIPINE BESYLATE"
  },
  {
    "form": "TABLET",
    "brand": "AMLOCARD 5 MG TABLET",
    "route": "ORAL",
    "substance": "AMLODIPINE BESYLATE"
  },
  {
    "form": "CAPSULE",
    "brand": "AMLODAR 10 MG CAPSULE",
    "route": "ORAL",
    "substance": "AMLODIPINE BESYLATE"
  },
  {
    "form": "CAPSULE",
    "brand": "AMLODAR 5 MG CAPSULE",
    "route": "ORAL",
    "substance": "AMLODIPINE BESYLATE"
  },
  {
    "form": "CAPSULE",
    "brand": "AMLOPHAR 5 MG CAPSULE",
    "route": "ORAL",
    "substance": "AMLODIPINE BESYLATE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "AMLOVAN 10/160 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "AMLODIPINE BESYLATE + VALSARTAN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "AMLOVAN 5/160 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "AMLODIPINE BESYLATE + VALSARTAN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "AMLOVAN-HCT 10/160/12.5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "AMLODIPINE BESYLATE + VALSARTAN + HYDROCHLOROTHIAZIDE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "AMLOVAN-HCT 10/160/25 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "AMLODIPINE BESYLATE + VALSARTAN + HYDROCHLOROTHIAZIDE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "AMLOVAN-HCT 5/160/12.5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "AMLODIPINE BESYLATE + VALSARTAN + HYDROCHLOROTHIAZIDE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "AMLOVAN-HCT 5/160/25 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "AMLODIPINE BESYLATE + VALSARTAN + HYDROCHLOROTHIAZIDE"
  },
  {
    "form": "TABLET",
    "brand": "AMLOX 10 MG TABLET",
    "route": "ORAL",
    "substance": "AMLODIPINE BESYLATE"
  },
  {
    "form": "TABLET",
    "brand": "AMLOX 5 MG TABLET",
    "route": "ORAL",
    "substance": "AMLODIPINE BESYLATE"
  },
  {
    "form": "POWDER FOR SOLUTION FOR INJECTION/INFUSION",
    "brand": "AMOCLAN 1.2 G POWDER FOR SOLUTION FOR INJECTION/INFUSION",
    "route": "IV",
    "substance": "AMOXICILLIN + CLAVULANIC ACID"
  },
  {
    "form": "TABLET",
    "brand": "AMOCLAN 375 MG TABLET",
    "route": "ORAL",
    "substance": "AMOXICILLIN + CLAVULANIC ACID"
  },
  {
    "form": "TABLET",
    "brand": "AMOCLAN BID 1 G TABLET",
    "route": "ORAL",
    "substance": "AMOXICILLIN + CLAVULANIC ACID"
  },
  {
    "form": "ORAL SUSPENSION",
    "brand": "AMOCLAN BID 200 MG/5ML ORAL SUSPENSION",
    "route": "ORAL",
    "substance": "AMOXICILLIN + CLAVULANIC ACID"
  },
  {
    "form": "ORAL SUSPENSION",
    "brand": "AMOCLAN BID 400 MG/5ML ORAL SUSPENSION",
    "route": "ORAL",
    "substance": "AMOXICILLIN + CLAVULANIC ACID"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "AMOCLAN FORTE 625 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "AMOXICILLIN + CLAVULANIC ACID"
  },
  {
    "form": "CREAM",
    "brand": "AMOCOMB 0.1 MIU+ 2.5 MG + 0.25 MG+ 1 MG MIU+MG/G CREAM",
    "route": "TOPICAL",
    "substance": "NYSTATIN 0.1 MIU/IG + NEOMYCIN SULPHATE MICRONIZED 2.5 MG/1G + GRAMICIDIN 0.25 MG/1 GM + TRIAMCINOLONE ACETONIDE 1 MG /1GM"
  },
  {
    "form": "CAPSULE",
    "brand": "AMODIP 5 MG CAPSULE",
    "route": "ORAL",
    "substance": "AMLODIPINE BESYLATE"
  },
  {
    "form": "CAPSULE",
    "brand": "AMOPRESS 5 MG CAPSULE",
    "route": "ORAL",
    "substance": "AMLODIPINE BESYLATE"
  },
  {
    "form": "CAPSULE",
    "brand": "AMOXAPEN 250 MG CAPSULE",
    "route": "ORAL",
    "substance": "AMOXICILLIN"
  },
  {
    "form": "ORAL SUSPENSION",
    "brand": "AMOXAPEN 250 MG/5ML ORAL SUSPENSION",
    "route": "ORAL",
    "substance": "AMOXICILLIN"
  },
  {
    "form": "CAPSULE",
    "brand": "AMOXAPEN 500 MG CAPSULE",
    "route": "ORAL",
    "substance": "AMOXICILLIN"
  },
  {
    "form": "POWDER FOR ORAL SUSPENSION",
    "brand": "AMOXIL 250 MG/5ML POWDER FOR ORAL SUSPENSION",
    "route": "ORAL",
    "substance": "AMOXICILLIN"
  },
  {
    "form": "CAPSULE",
    "brand": "AMOXIL 500 MG CAPSULE",
    "route": "ORAL",
    "substance": "AMOXICILLIN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "AMOXYDAR 1 G FILM COATED TABLET",
    "route": "ORAL",
    "substance": "AMOXICILLIN"
  },
  {
    "form": "CAPSULE",
    "brand": "AMOXYDAR 250 MG CAPSULE",
    "route": "ORAL",
    "substance": "AMOXICILLIN"
  },
  {
    "form": "CAPSULE",
    "brand": "AMOXYDAR FORTE 500 MG CAPSULE",
    "route": "ORAL",
    "substance": "AMOXICILLIN"
  },
  {
    "form": "POWDER FOR CONCENTRATE FOR DISPERSION FOR INFUSION",
    "brand": "AMPHOTERICIN B TILLOMED 50 MG POWDER FOR CONCENTRATE FOR DISPERSION FOR INFUSION",
    "route": "IV",
    "substance": "AMPHOTERICIN B"
  },
  {
    "form": "ENTERIC COATED TABLET",
    "brand": "AMRASE 300/50/30 MG ENTERIC COATED TABLET",
    "route": "ORAL",
    "substance": "PANCREATIN + PAPAIN + OX BILE EXTRACT"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "AMRI-K 10 MG/ML SOLUTION FOR INJECTION",
    "route": "IV/IM/SC",
    "substance": "PHYTOMENADIONE"
  },
  {
    "form": "ORAL SUSPENSION",
    "brand": "AMRIZOLE 200 MG/5ML ORAL SUSPENSION",
    "route": "ORAL",
    "substance": "BENZOYL METRONIDAZOLE"
  },
  {
    "form": "SUPPOSITORY",
    "brand": "AMRIZOLE 500 MG SUPPOSITORY",
    "route": "VAGINAL",
    "substance": "METRONIDAZOLE"
  },
  {
    "form": "TABLET",
    "brand": "AMURETIC 5/50 MG TABLET",
    "route": "ORAL",
    "substance": "AMILORIDE HCL + HYDROCHLOROTHIAZIDE"
  },
  {
    "form": "FILM-COATED TABLET",
    "brand": "AMVA DENK 10/160 MG FILM-COATED TABLET",
    "route": "ORAL",
    "substance": "AMLODIPIN + VALSRTAN"
  },
  {
    "form": "FILM-COATED TABLET",
    "brand": "AMVA DENK 5/160 MG FILM-COATED TABLET",
    "route": "ORAL",
    "substance": "AMLODIPIN + VALSRTAN"
  },
  {
    "form": "CAPSULE",
    "brand": "AMVASC 10 MG CAPSULE",
    "route": "ORAL",
    "substance": "AMLODIPINE BESYLATE"
  },
  {
    "form": "CAPSULE",
    "brand": "AMVASC 2.5 MG CAPSULE",
    "route": "ORAL",
    "substance": "AMLODIPINE BESYLATE"
  },
  {
    "form": "CAPSULE",
    "brand": "AMVASC 5 MG CAPSULE",
    "route": "ORAL",
    "substance": "AMLODIPINE BESYLATE"
  },
  {
    "form": "SYRUP",
    "brand": "AMYDRAMINE EXPECTORANT (SUGAR FREE) 13.5/131.5/57 MG/5ML SYRUP",
    "route": "ORAL",
    "substance": "DIPHENHYDRAMINE HCL + AMMONIUM CHLORIDE + SODIUM CITRATE"
  },
  {
    "form": "SYRUP",
    "brand": "AMYDRAMINE EXPECTORANT 13.5/131.5/57/1 MG/5ML SYRUP",
    "route": "ORAL",
    "substance": "DIPHENHYDRAMINE HCL + AMMONIUM CHLORIDE + SODIUM CITRATE"
  },
  {
    "form": "SYRUP",
    "brand": "AMYDRAMINE PAEDIATRIC 7/28.5 MG/5ML SYRUP",
    "route": "ORAL",
    "substance": "DIPHENHYDRAMINE HCL + SODIUM CITRATE"
  },
  {
    "form": "TABLET",
    "brand": "ANATAX 16 MG TABLET",
    "route": "ORAL",
    "substance": "BETAHISTINE DIHYDROCHLORIDE"
  },
  {
    "form": "TABLET",
    "brand": "ANATAX 24 MG TABLET",
    "route": "ORAL",
    "substance": "BETAHISTINE DIHYDROCHLORIDE"
  },
  {
    "form": "TABLET",
    "brand": "ANATAX 8 MG TABLET",
    "route": "ORAL",
    "substance": "BETAHISTINE DIHYDROCHLORIDE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "ANDORIVABAN 10 MG  FILM COATED TABLET",
    "route": "ORAL",
    "substance": "RIVAROXABAN"
  },
  {
    "form": "GEL",
    "brand": "ANDROGEL 16.2 MG/G GEL",
    "route": "TRANSDERMAL",
    "substance": "TESTOSTERONE"
  },
  {
    "form": "TABLET",
    "brand": "ANDROZ 100 100 MG TABLET",
    "route": "ORAL",
    "substance": "SILDENAFIL CITRATE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "ANGINET 160 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "VALSARTAN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "ANGINET 80 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "VALSARTAN"
  },
  {
    "form": "LOZENGES",
    "brand": "ANGINOVA 0.25/1 MG LOZENGES",
    "route": "ORAL",
    "substance": "DEQUALINIUM CHLORIDE + LIDOCAINE HCL"
  },
  {
    "form": "INHALATION POWDER, PRE-DISPENSED",
    "brand": "ANORO ELLIPTA 62.5/25 MCG INHALATION POWDER, PRE-DISPENSED",
    "route": "INHALATION",
    "substance": "UMECLIDINIUM + VILANTEROL TRIFENATATE"
  },
  {
    "form": "ORAL SOLUTION",
    "brand": "ANTAGRA  100 MG/ML  ORAL SOLUTION",
    "route": "ORAL",
    "substance": "LEVETIRACETAM"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "ANTAGRA  1000 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "LEVETIRACETAM"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "ANTAGRA  250 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "LEVETIRACETAM"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "ANTAGRA  500 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "LEVETIRACETAM"
  },
  {
    "form": "TABLET",
    "brand": "ANTAGRA  750 MG TABLET",
    "route": "ORAL",
    "substance": "LEVETIRACETAM"
  },
  {
    "form": "EXTENDED RELEASE FILM COATED TABLET",
    "brand": "ANTAGRA XR 500 MG EXTENDED RELEASE FILM COATED TABLET",
    "route": "ORAL",
    "substance": "LEVETIRACETAM"
  },
  {
    "form": "EXTENDED RELEASE FILM COATED TABLET",
    "brand": "ANTAGRA XR 750 MG EXTENDED RELEASE FILM COATED TABLET",
    "route": "ORAL",
    "substance": "LEVETIRACETAM"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "ANTIPLEX 75 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "CLOPIDOGREL"
  },
  {
    "form": "CAPSULE",
    "brand": "ANXETIN 20 MG CAPSULE",
    "route": "ORAL",
    "substance": "FLUOXETINE HCL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "APDX 2.5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "APIXABAN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "APDX 5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "APIXABAN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "APHRODIL 50 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "SILDENAFIL CITRATE"
  },
  {
    "form": "EYE DROPS",
    "brand": "APICROM 2 % EYE DROPS",
    "route": "OPHTHALMIC",
    "substance": "SODIUM CROMOGLICATE"
  },
  {
    "form": "SOLUTION FOR INJECTION IN PRE-FILLED PEN",
    "brand": "APIDRA SOLOSTAR 100 U/ML SOLUTION FOR INJECTION IN PRE-FILLED PEN",
    "route": "SC",
    "substance": "INSULIN GLULISINE"
  },
  {
    "form": "FILM-COATED TABLET",
    "brand": "APIFLO 2.5 2.5 MG FILM-COATED TABLET",
    "route": "ORAL",
    "substance": "APIXABAN"
  },
  {
    "form": "FILM-COATED TABLET",
    "brand": "APIFLO 5 5 MG FILM-COATED TABLET",
    "route": "ORAL",
    "substance": "APIXABAN"
  },
  {
    "form": "EYE/EAR DROPS",
    "brand": "APIGEN 0.3 % EYE/EAR DROPS",
    "route": "OPHTHALMIC",
    "substance": "GENTAMICIN SULFATE"
  },
  {
    "form": "EYE/NASAL DROPS",
    "brand": "APIHIST 0.5/0.025 % EYE/NASAL DROPS",
    "route": "OPHTHALMIC/NASAL",
    "substance": "ANTAZOLINE PHOSPHATE + NAPHAZOLINE HCL"
  },
  {
    "form": "EYE DROPS",
    "brand": "APILLERG 0.5/0.4 MG/ML EYE DROPS",
    "route": "OPHTHALMIC",
    "substance": "ANTAZOLINE HCL + TETRAHYDROZOLINE HCL"
  },
  {
    "form": "EYE DROPS",
    "brand": "APIMOL 0.5 % EYE DROPS",
    "route": "OPHTHALMIC",
    "substance": "TIMOLOL MALEATE"
  },
  {
    "form": "FILM-COATED TABLET",
    "brand": "APIQX 2.5 MG FILM-COATED TABLET",
    "route": "ORAL",
    "substance": "APIXABAN"
  },
  {
    "form": "FILM-COATED TABLET",
    "brand": "APIQX 5 MG FILM-COATED TABLET",
    "route": "ORAL",
    "substance": "APIXABAN"
  },
  {
    "form": "EYE DROPS",
    "brand": "APITROPIN 1 % EYE DROPS",
    "route": "OPHTHALMIC",
    "substance": "ATROPINE SULFATE"
  },
  {
    "form": "TABLET",
    "brand": "APIXABAN SPC 5 MG TABLET",
    "route": "ORAL",
    "substance": "APIXABAN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "APIXORED 2.5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "APIXABAN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "APIXORED 5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "APIXABAN"
  },
  {
    "form": "EYE DROPS",
    "brand": "APIZAD 0.025 % EYE DROPS",
    "route": "OPHTHALMIC",
    "substance": "KETOTIFEN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "APO-ABIRATERONE 250 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ABIRATERONE ACETATE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "APO-ABIRATERONE 500 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ABIRATERONE ACETATE"
  },
  {
    "form": "TABLET",
    "brand": "APO-ALENDRONATE 70 MG TABLET",
    "route": "ORAL",
    "substance": "ALENDRONIC ACID"
  },
  {
    "form": "FILM-COATED TABLET",
    "brand": "APO-APIXABAN 2.5 MG FILM-COATED TABLET",
    "route": "ORAL",
    "substance": "APIXABAN"
  },
  {
    "form": "FILM-COATED TABLET",
    "brand": "APO-APIXABAN 5 MG FILM-COATED TABLET",
    "route": "ORAL",
    "substance": "APIXABAN"
  },
  {
    "form": "TABLET",
    "brand": "APO-ARIPIPRAZOLE 10 MG TABLET",
    "route": "ORAL",
    "substance": "ARIPIPRAZOLE"
  },
  {
    "form": "TABLET",
    "brand": "APO-ARIPIPRAZOLE 15 MG TABLET",
    "route": "ORAL",
    "substance": "ARIPIPRAZOLE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "APO-ATORVASTATIN  10 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ATORVASTATIN CALCIUM"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "APO-ATORVASTATIN  20 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ATORVASTATIN CALCIUM"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "APO-ATORVASTATIN  40 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ATORVASTATIN CALCIUM"
  },
  {
    "form": "TABLET",
    "brand": "APO-DEXAMETHASONE 0.5 MG TABLET",
    "route": "ORAL",
    "substance": "DEXAMETHASONE"
  },
  {
    "form": "TABLET",
    "brand": "APO-DEXAMETHASONE 4 MG TABLET",
    "route": "ORAL",
    "substance": "DEXAMETHASONE"
  },
  {
    "form": "DELAYED RELEASE TABLET",
    "brand": "APO-DOXYLAMINE/B6 10/10 MG DELAYED RELEASE TABLET",
    "route": "ORAL",
    "substance": "DOXYLAMINE SUCCINATE/PYRIDOXINE HYDROCHLORIDE"
  },
  {
    "form": "TABLET",
    "brand": "APO-ESCITALOPRAM 10 MG TABLET",
    "route": "ORAL",
    "substance": "ESCITALOPRAM OXALATE"
  },
  {
    "form": "TABLET",
    "brand": "APO-ESCITALOPRAM 20 MG TABLET",
    "route": "ORAL",
    "substance": "ESCITALOPRAM OXALATE"
  },
  {
    "form": "MODIFIED RELEASE TABLET",
    "brand": "APO-GLICLAZIDE MR 60 MG MODIFIED RELEASE TABLET",
    "route": "ORAL",
    "substance": "GLICLAZIDE"
  },
  {
    "form": "TABLET",
    "brand": "APO-LEFLUNOMIDE 20 MG TABLET",
    "route": "ORAL",
    "substance": "LEFLUNOMIDE"
  },
  {
    "form": "ORODISPERSIBLE TABLET",
    "brand": "APO-OLANZAPINE ODT 10 MG ORODISPERSIBLE TABLET",
    "route": "ORAL",
    "substance": "OLANZAPINE"
  },
  {
    "form": "ORODISPERSIBLE TABLET",
    "brand": "APO-OLANZAPINE ODT 5 MG ORODISPERSIBLE TABLET",
    "route": "ORAL",
    "substance": "OLANZAPINE"
  },
  {
    "form": "CAPSULE",
    "brand": "APO-SERTRALINE 100 MG CAPSULE",
    "route": "ORAL",
    "substance": "SERTRALINE HCL"
  },
  {
    "form": "CAPSULE",
    "brand": "APO-SERTRALINE 50 MG CAPSULE",
    "route": "ORAL",
    "substance": "SERTRALINE HCL"
  },
  {
    "form": "CONTROLLED RELEASE TABLET",
    "brand": "APO-TAMSULOSIN 0.4 MG CONTROLLED RELEASE TABLET",
    "route": "ORAL",
    "substance": "TAMSULOSIN HYDROCHLORIDE"
  },
  {
    "form": "SYRUP",
    "brand": "APPI-D 0.5 MG/10ML SYRUP",
    "route": "ORAL",
    "substance": "PIZOTIFEN MALEATE"
  },
  {
    "form": "INHALATION SOLUTION",
    "brand": "APRELEX 20 MCG/ML INHALATION SOLUTION",
    "route": "INHALATION",
    "substance": "ILOPROST"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "APRIVA (STARTER PACK) 10/20/30 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "APREMILAST"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "APRIVA 30 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "APREMILAST"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "APROVEL 150 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "IRBESARTAN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "APROVEL 300 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "IRBESARTAN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "APXIA 2.5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "APIXABAN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "APXIA 5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "APIXABAN"
  },
  {
    "form": "TABLET",
    "brand": "AQUIPTA  60 MG TABLET",
    "route": "ORAL",
    "substance": "ATOGEPANT"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "ARANESP 10 MCG SOLUTION FOR INJECTION",
    "route": "IV/SC",
    "substance": "DARBEPOETIN ALFA"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "ARANESP WITH ANG 100 MCG SOLUTION FOR INJECTION",
    "route": "IV/SC",
    "substance": "DARBEPOETIN ALFA"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "ARANESP WITH ANG 150 MCG SOLUTION FOR INJECTION",
    "route": "IV/SC",
    "substance": "DARBEPOETIN ALFA"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "ARANESP WITH ANG 20 MCG SOLUTION FOR INJECTION",
    "route": "IV/SC",
    "substance": "DARBEPOETIN ALFA"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "ARANESP WITH ANG 30 MCG SOLUTION FOR INJECTION",
    "route": "IV/SC",
    "substance": "DARBEPOETIN ALFA"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "ARANESP WITH ANG 300 MCG SOLUTION FOR INJECTION",
    "route": "IV/SC",
    "substance": "DARBEPOETIN ALFA"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "ARANESP WITH ANG 40 MCG SOLUTION FOR INJECTION",
    "route": "IV/SC",
    "substance": "DARBEPOETIN ALFA"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "ARANESP WITH ANG 50 MCG SOLUTION FOR INJECTION",
    "route": "IV/SC",
    "substance": "DARBEPOETIN ALFA"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "ARANESP WITH ANG 500 MCG SOLUTION FOR INJECTION",
    "route": "IV/SC",
    "substance": "DARBEPOETIN ALFA"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "ARANESP WITH ANG 60 MCG SOLUTION FOR INJECTION",
    "route": "IV/SC",
    "substance": "DARBEPOETIN ALFA"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "ARANESP WITH ANG 80 MCG SOLUTION FOR INJECTION",
    "route": "IV/SC",
    "substance": "DARBEPOETIN ALFA"
  },
  {
    "form": "SUSPENSION FOR INJECTION",
    "brand": "ARAPENTA   SUSPENSION FOR INJECTION",
    "route": "IM",
    "substance": "EACH 0.5ML DOSE CONTAINS \nDIPHTHERIA TOXOID 15 LF + TETANUS TOXOID 10 LF + INACTIVATED WHOLE CELL PERTUSSIS ≥ 4 IU + PURIFIED HEPATITIS B SURFACE ANTIGEN (HBSAG) 10MCG + H. INFLUENZAE TYPE B ANTIGEN AS A PRP CONJUGATE 30-50MCG"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "ARBAVAL  160 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "VALSARTAN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "ARBAVAL  320 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "VALSARTAN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "ARBAVAL  40 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "VALSARTAN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "ARBAVAL  80 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "VALSARTAN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "ARBAVAL PLUS 160/12.5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "VALSARTAN + HYDROCHLOROTHIAZIDE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "ARBAVAL PLUS 160/25 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "VALSARTAN + HYDROCHLOROTHIAZIDE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "ARBAVAL PLUS 320/25 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "VALSARTAN + HYDROCHLOROTHIAZIDE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "ARBAVASC HCT 10/160/12.5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "AMLODIPINE + VALSARTAN + HYDROCHLOROTHIAZIDE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "ARBAVASC HCT 10/160/25 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "AMLODIPINE + VALSARTAN + HYDROCHLOROTHIAZIDE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "ARBAVASC HCT 5/160/12.5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "AMLODIPINE + VALSARTAN + HYDROCHLOROTHIAZIDE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "ARBAVASC HCT 5/160/25 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "AMLODIPINE + VALSARTAN + HYDROCHLOROTHIAZIDE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "ARBITEN 160 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "VALSARTAN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "ARBITEN 80 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "VALSARTAN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "ARBITEN PLUS 160/12.5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "VALSARTAN+HYDROCHLOROTHIAZIDE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "ARBITEN PLUS 160/25 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "VALSARTAN+HYDROCHLOROTHIAZIDE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "ARBITEN PLUS 80/12.5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "VALSARTAN + HYDROCHLOROTHIAZIDE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "ARCOXIA 120 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ETORICOXIB"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "ARCOXIA 30 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ETORICOXIB"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "ARCOXIA 60 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ETORICOXIB"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "ARCOXIA 90 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ETORICOXIB"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "AREMED 1 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ANASTROZOLE"
  },
  {
    "form": "NASAL SPRAY",
    "brand": "ARESIL 0.05 % NASAL SPRAY",
    "route": "NASAL",
    "substance": "MOMETASONE FUROATE"
  },
  {
    "form": "POWDER AND SUSPENSION FOR SUSPENSION FOR INJECTION",
    "brand": "AREXVY 120 MCG/0.5ML POWDER AND SUSPENSION FOR SUSPENSION FOR INJECTION",
    "route": "IM",
    "substance": "RESPIRATORY SYNCYTIAL VIRUS (RSV) VACCINE, (RECOMBINANT, ADJUVANTED WITH AS01E)"
  },
  {
    "form": "FILM-COATED TABLET",
    "brand": "ARGENTA  60 MG FILM-COATED TABLET",
    "route": "ORAL",
    "substance": "ETORICOXIB"
  },
  {
    "form": "FILM-COATED TABLET",
    "brand": "ARGENTA  90 MG FILM-COATED TABLET",
    "route": "ORAL",
    "substance": "ETORICOXIB"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "ARGENTA 120 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ETORICOXIB"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "ARICEPT 5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "DONEPEZIL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "ARIMIDEX 1 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ANASTROZOLE"
  },
  {
    "form": "ORODISPERSIBLE TABLET",
    "brand": "ARINA 10 MG ORODISPERSIBLE TABLET",
    "route": "ORAL",
    "substance": "ARIPIPRAZOLE"
  },
  {
    "form": "ORODISPERSIBLE TABLET",
    "brand": "ARINA 15 MG ORODISPERSIBLE TABLET",
    "route": "ORAL",
    "substance": "ARIPIPRAZOLE"
  },
  {
    "form": "TABLET",
    "brand": "ARIP-10 10 MG TABLET",
    "route": "ORAL",
    "substance": "ARIPIPRAZOLE"
  },
  {
    "form": "TABLET",
    "brand": "ARIP-15 15 MG TABLET",
    "route": "ORAL",
    "substance": "ARIPIPRAZOLE"
  },
  {
    "form": "TABLET",
    "brand": "ARIPLE 15 15 MG TABLET",
    "route": "ORAL",
    "substance": "ARIPIPRAZOLE"
  },
  {
    "form": "ORAL SOLUTION",
    "brand": "ARIPLEX 1 MG/ML ORAL SOLUTION",
    "route": "ORAL",
    "substance": "ARIPIPRAZOLE"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "ARIXTRA 2.5 MG/0.5ML SOLUTION FOR INJECTION",
    "route": "IV/SC",
    "substance": "FONDAPARINUX SODIUM"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "ARKATOR 120 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ETORICOXIB"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "ARKATOR 60 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ETORICOXIB"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "ARKATOR 90 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ETORICOXIB"
  },
  {
    "form": "SUGAR COATED TABLET",
    "brand": "AROMASIN 25 MG SUGAR COATED TABLET",
    "route": "ORAL",
    "substance": "EXEMESTANE"
  },
  {
    "form": "EYE DROPS SOLUTION",
    "brand": "AROX 0.5 % W/V EYE DROPS SOLUTION",
    "route": "OPHTHALMIC",
    "substance": "MOXIFLOXACIN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "AROX 400 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "MOXIFLOXACIN HYDROCHLORIDE"
  },
  {
    "form": "EYE DROPS SOLUTION",
    "brand": "AROX UD 0.5 % EYE DROPS SOLUTION",
    "route": "OPHTHALMIC",
    "substance": "MOXIFLOXACIN HCL"
  },
  {
    "form": "TABLET",
    "brand": "AROXICAM 15 MG TABLET",
    "route": "ORAL",
    "substance": "MELOXICAM"
  },
  {
    "form": "ORAL SOLUTION",
    "brand": "ARPENIA 1 MG/ML ORAL SOLUTION",
    "route": "ORAL",
    "substance": "ARIPIPRAZOLE"
  },
  {
    "form": "TABLET",
    "brand": "ARPENIA 10 MG TABLET",
    "route": "ORAL",
    "substance": "ARIPIPRAZOLE"
  },
  {
    "form": "TABLET",
    "brand": "ARPENIA 15 MG TABLET",
    "route": "ORAL",
    "substance": "ARIPIPRAZOLE"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "ARSENIC TRIOXIDE INJECTION 1 MG/ML SOLUTION FOR INJECTION",
    "route": "IV",
    "substance": "ARSENIC TRIOXIDE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "ARTHFREE 20 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "LEFLUNOMIDE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "ARTIZ 10 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "CETIRIZINE DIHYDROCHLORIDE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "ARVIDA 0.5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ENTECAVIR"
  },
  {
    "form": "TABLET",
    "brand": "ASACOL 400 MG TABLET",
    "route": "ORAL",
    "substance": "MESALAZINE"
  },
  {
    "form": "SUPPOSITORY",
    "brand": "ASACOL 500 MG SUPPOSITORY",
    "route": "RECTAL",
    "substance": "MESALAZINE"
  },
  {
    "form": "RECTAL SUSPENSION",
    "brand": "ASACOL ENEMA 4 G/100ML RECTAL SUSPENSION",
    "route": "RECTAL",
    "substance": "MESALAZINE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "ASCENTA 20 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "TADALAFIL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "ASCENTA 5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "TADALAFIL"
  },
  {
    "form": "TABLET",
    "brand": "ASMAFORT 1 MG TABLET",
    "route": "ORAL",
    "substance": "KETOTIFEN"
  },
  {
    "form": "SYRUP",
    "brand": "ASMAFORT 1 MG/5ML SYRUP",
    "route": "ORAL",
    "substance": "KETOTIFEN"
  },
  {
    "form": "EFFERVESCENT TABLET",
    "brand": "ASPIRIN 'C' 400/240 MG EFFERVESCENT TABLET",
    "route": "ORAL",
    "substance": "ACETYLSALICYLIC ACID + ASCORBIC ACID"
  },
  {
    "form": "ENTERIC COATED TABLET",
    "brand": "ASPIRIN PROTECT 100 100 MG ENTERIC COATED TABLET",
    "route": "ORAL",
    "substance": "ACETYLSALICYLIC ACID"
  },
  {
    "form": "TABLET",
    "brand": "ASTHATOR 10 MG TABLET",
    "route": "ORAL",
    "substance": "MONTELUKAST SODIUM"
  },
  {
    "form": "CHEWABLE TABLET",
    "brand": "ASTHATOR 4 MG CHEWABLE TABLET",
    "route": "ORAL",
    "substance": "MONTELUKAST SODIUM"
  },
  {
    "form": "CHEWABLE TABLET",
    "brand": "ASTHATOR 5 MG CHEWABLE TABLET",
    "route": "ORAL",
    "substance": "MONTELUKAST SODIUM"
  },
  {
    "form": "TABLET",
    "brand": "ATACAND 16 MG TABLET",
    "route": "ORAL",
    "substance": "CANDESARTAN CILEXETIL"
  },
  {
    "form": "TABLET",
    "brand": "ATACAND 8 MG TABLET",
    "route": "ORAL",
    "substance": "CANDESARTAN CILEXETIL"
  },
  {
    "form": "TABLET",
    "brand": "ATACAND PLUS 16/12.5 MG TABLET",
    "route": "ORAL",
    "substance": "CANDESARTAN CILEXETIL + HYDROCHLOROTHIAZIDE"
  },
  {
    "form": "FILM-COATED TABLET",
    "brand": "ATLIPOS 10 10 MG FILM-COATED TABLET",
    "route": "ORAL",
    "substance": "ATORVASTATIN CALCIUM"
  },
  {
    "form": "FILM-COATED TABLET",
    "brand": "ATLIPOS 20 20 MG FILM-COATED TABLET",
    "route": "ORAL",
    "substance": "ATORVASTATIN CALCIUM"
  },
  {
    "form": "FILM-COATED TABLET",
    "brand": "ATLIPOS 40 40 MG FILM-COATED TABLET",
    "route": "ORAL",
    "substance": "ATORVASTATIN CALCIUM"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "ATOCOR 10 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ATORVASTATIN CALCIUM TRIHYDRATE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "ATOCOR 20 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ATORVASTATIN CALCIUM TRIHYDRATE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "ATOCOR 40 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ATORVASTATIN CALCIUM TRIHYDRATE"
  },
  {
    "form": "OINTMENT",
    "brand": "ATOPIC 0.1 % OINTMENT",
    "route": "TOPICAL",
    "substance": "TACROLIMUS"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "ATORLIP 10 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ATORVASTATIN CALCIUM"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "ATORLIP 20 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ATORVASTATIN CALCIUM"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "ATORLIP 40 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ATORVASTATIN CALCIUM"
  },
  {
    "form": "TABLET",
    "brand": "ATORMIN 100 MG TABLET",
    "route": "ORAL",
    "substance": "ATENOLOL"
  },
  {
    "form": "TABLET",
    "brand": "ATORMIN 50 MG TABLET",
    "route": "ORAL",
    "substance": "ATENOLOL"
  },
  {
    "form": "TABLET",
    "brand": "ATORWIN 10 MG TABLET",
    "route": "ORAL",
    "substance": "ATORVASTATIN CALCIUM"
  },
  {
    "form": "TABLET",
    "brand": "ATORWIN 20 MG TABLET",
    "route": "ORAL",
    "substance": "ATORVASTATIN CALCIUM"
  },
  {
    "form": "TABLET",
    "brand": "ATORWIN 40 MG TABLET",
    "route": "ORAL",
    "substance": "ATORVASTATIN CALCIUM"
  },
  {
    "form": "TABLET",
    "brand": "ATORWIN 80 MG TABLET",
    "route": "ORAL",
    "substance": "ATORVASTATIN CALCIUM"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "ATOXIA 120 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ETORICOXIB"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "ATOXIA 60 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ETORICOXIB"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "ATOXIA 90 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ETORICOXIB"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "ATOZET 10/10 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "EZETIMIBE + ATORVASTATIN CALCIUM"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "ATOZET 10/20 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "EZETIMIBE + ATORVASTATIN CALCIUM"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "ATOZET 10/40 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "EZETIMIBE + ATORVASTATIN CALCIUM"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "ATOZET 10/80 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "EZETIMIBE + ATORVASTATIN CALCIUM"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "ATROPINE SULFATE STEROP 0.5 MG/ML SOLUTION FOR INJECTION",
    "route": "IV/IM/SC",
    "substance": "ATROPINE SULFATE"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "ATROPINE SULPHATE INJECTION 0.5 MG/ML SOLUTION FOR INJECTION",
    "route": "IV/IM/SC",
    "substance": "ATROPINE SULFATE"
  },
  {
    "form": "NEBULIZER SOLUTION",
    "brand": "ATROSOL 250 MCG/ML NEBULIZER SOLUTION",
    "route": "INHALATION",
    "substance": "IPRATROPIUM BROMIDE"
  },
  {
    "form": "PRESSURISED INHALATION, SOLUTION",
    "brand": "ATROVENT COMP HFA 20/50 MCG PRESSURISED INHALATION, SOLUTION",
    "route": "INHALATION",
    "substance": "IPRATROPIUM BROMIDE + FENOTEROL HYDROBROMIDE"
  },
  {
    "form": "PRESSURISED INHALATION, SOLUTION",
    "brand": "ATROVENT N 20 MCG PRESSURISED INHALATION, SOLUTION",
    "route": "INHALATION",
    "substance": "IPRATROPIUM BROMIDE"
  },
  {
    "form": "NEBULISER SOLUTION",
    "brand": "ATROVENT UDV 250 MCG/2ML NEBULISER SOLUTION",
    "route": "INHALATION",
    "substance": "IPRATROPIUM BROMIDE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "AUBAGIO 14 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "TERIFLUNOMIDE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "AUGMENTIN 1 G FILM COATED TABLET",
    "route": "ORAL",
    "substance": "AMOXICILLIN + CLAVULANIC ACID"
  },
  {
    "form": "ORAL SUSPENSION",
    "brand": "AUGMENTIN 156.25 MG/5ML ORAL SUSPENSION",
    "route": "ORAL",
    "substance": "AMOXICILLIN + CLAVULANIC ACID"
  },
  {
    "form": "POWDER FOR ORAL SUSPENSION",
    "brand": "AUGMENTIN 228 MG/5ML POWDER FOR ORAL SUSPENSION",
    "route": "ORAL",
    "substance": "AMOXICILLIN + CLAVULANIC ACID"
  },
  {
    "form": "POWDER FOR ORAL SUSPENSION",
    "brand": "AUGMENTIN 312.5 MG/5ML POWDER FOR ORAL SUSPENSION",
    "route": "ORAL",
    "substance": "AMOXICILLIN + CLAVULANIC ACID"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "AUGMENTIN 375 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "AMOXICILLIN + CLAVULANIC ACID"
  },
  {
    "form": "POWDER FOR ORAL SUSPENSION",
    "brand": "AUGMENTIN 457 MG/5ML POWDER FOR ORAL SUSPENSION",
    "route": "ORAL",
    "substance": "AMOXICILLIN + CLAVULANIC ACID"
  },
  {
    "form": "ORAL DROPS",
    "brand": "AUGMENTIN 62.5 MG/ML ORAL DROPS",
    "route": "ORAL",
    "substance": "AMOXICILLIN + CLAVULANIC ACID"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "AUGMENTIN 625 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "AMOXICILLIN + CLAVULANIC ACID"
  },
  {
    "form": "POWDER FOR ORAL SUSPENSION",
    "brand": "AUGMENTIN ES 642.9 MG/5ML POWDER FOR ORAL SUSPENSION",
    "route": "ORAL",
    "substance": "AMOXICILLIN + CLAVULANIC ACID"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "AUROLENA 5 5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "LINAGLIPTIN"
  },
  {
    "form": "TABLET",
    "brand": "AUROPODOX 200 MG TABLET",
    "route": "ORAL",
    "substance": "CEFPODOXIME PROXETIL"
  },
  {
    "form": "POWDER FOR SOLUTION FOR INJECTION",
    "brand": "AUROTAZ-P 4.5 G POWDER FOR SOLUTION FOR INJECTION",
    "route": "IV",
    "substance": "PIPERACILLIN SODIUM + TAZOBACTAM SODIUM"
  },
  {
    "form": "TABLET",
    "brand": "AUROXETIL 250 MG TABLET",
    "route": "ORAL",
    "substance": "CEFUROXIME AXETIL"
  },
  {
    "form": "TABLET",
    "brand": "AUROXETIL 500 MG TABLET",
    "route": "ORAL",
    "substance": "CEFUROXIME AXETIL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "AVALOX 400 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "MOXIFLOXACIN"
  },
  {
    "form": "SOLUTION FOR INFUSION",
    "brand": "AVALOX 400 MG/250ML SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "MOXIFLOXACIN"
  },
  {
    "form": "NASAL SPRAY",
    "brand": "AVAMYS 27.5 MCG NASAL SPRAY",
    "route": "NASAL",
    "substance": "FLUTICASONE FUROATE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "AVANSART 150 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "IRBESARTAN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "AVANSART 300 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "IRBESARTAN"
  },
  {
    "form": "CONCENTRATE FOR SOLUTION FOR INFUSION",
    "brand": "AVASTIN 100 MG/4ML CONCENTRATE FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "BEVACIZUMAB"
  },
  {
    "form": "CONCENTRATE FOR SOLUTION FOR INFUSION",
    "brand": "AVASTIN 400 MG/16ML CONCENTRATE FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "BEVACIZUMAB"
  },
  {
    "form": "FILM-COATED TABLET",
    "brand": "AVERTO PLUS 180/10 MG/MG FILM-COATED TABLET",
    "route": "ORAL",
    "substance": "DEMPEDOIC ACID + EZETIMBE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "AVIALIS 20 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "TADALAFIL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "AVIALIS 5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "TADALAFIL"
  },
  {
    "form": "SYRUP",
    "brand": "AVILOP 35 MG/5ML SYRUP",
    "route": "ORAL",
    "substance": "DRIED IVY LEAF EXTRACT"
  },
  {
    "form": "CREAM",
    "brand": "AVOBAN 2 % W/W CREAM",
    "route": "TOPICAL",
    "substance": "MUPIROCIN"
  },
  {
    "form": "OINTMENT",
    "brand": "AVOBAN 2 % W/W OINTMENT",
    "route": "TOPICAL",
    "substance": "MUPIROCIN"
  },
  {
    "form": "NASAL OINTMENT",
    "brand": "AVOBAN 2 %W/W NASAL OINTMENT",
    "route": "NASAL",
    "substance": "MUPIROCIN CALCIUM"
  },
  {
    "form": "CUTANEOUS SPRAY",
    "brand": "AVOCAINE 10 % CUTANEOUS SPRAY",
    "route": "TOPICAL",
    "substance": "LIDOCAINE"
  },
  {
    "form": "TOPICAL SOLUTION",
    "brand": "AVOCIN 1 %W/V TOPICAL SOLUTION",
    "route": "TOPICAL",
    "substance": "CLINDAMYCIN PHOSPHATE"
  },
  {
    "form": "VAGINAL CREAM",
    "brand": "AVOCIN 2 %W/W VAGINAL CREAM",
    "route": "VAGINAL",
    "substance": "CLINDAMYCIN PHOSPHATE"
  },
  {
    "form": "AQUEOUS NASAL SPRAY",
    "brand": "AVOCOM 0.05 % W/W AQUEOUS NASAL SPRAY",
    "route": "NASAL",
    "substance": "MOMETASONE FUROATE"
  },
  {
    "form": "OINTMENT",
    "brand": "AVOCOM 0.1 % OINTMENT",
    "route": "TOPICAL",
    "substance": "MOMETASONE FUROATE"
  },
  {
    "form": "CREAM",
    "brand": "AVOCOM-M 0.1/2 % W/W CREAM",
    "route": "TOPICAL",
    "substance": "MOMETASONE FUROATE + MICONAZOLE NITRATE"
  },
  {
    "form": "CAPSULE",
    "brand": "AVODART 0.5 MG CAPSULE",
    "route": "ORAL",
    "substance": "DUTASTERIDE"
  },
  {
    "form": "CUTANEOUS SOLUTION",
    "brand": "AVOGAIN 2 % CUTANEOUS SOLUTION",
    "route": "TOPICAL",
    "substance": "MINOXIDIL"
  },
  {
    "form": "CUTANEOUS SOLUTION",
    "brand": "AVOGAIN 5 % CUTANEOUS SOLUTION",
    "route": "TOPICAL",
    "substance": "MINOXIDIL"
  },
  {
    "form": "TOPICAL SOLUTION",
    "brand": "AVOMACK SOLUTION 16.7/16.7 %W/W TOPICAL SOLUTION",
    "route": "TOPICAL",
    "substance": "SALICYLIC ACID + LACTIC ACID"
  },
  {
    "form": "OINTMENT",
    "brand": "AVOMEB 0.25 % OINTMENT",
    "route": "TOPICAL",
    "substance": "B-SITOSTEROL"
  },
  {
    "form": "OINTMENT",
    "brand": "AVOMEB EXTRA 0.25 % W/W OINTMENT",
    "route": "TOPICAL",
    "substance": "B-SITOSTEROL"
  },
  {
    "form": "SOLUTION FOR INJECTION IN PRE-FILLED PEN",
    "brand": "AVONEX 30 MCG/0.5ML SOLUTION FOR INJECTION IN PRE-FILLED PEN",
    "route": "IM",
    "substance": "INTERFERON BETA-1A"
  },
  {
    "form": "CREAM",
    "brand": "AVOQUIN 4 % CREAM",
    "route": "TOPICAL",
    "substance": "HYDROQUINONE"
  },
  {
    "form": "CREAM",
    "brand": "AVOTIN-A 0.05 % W/W CREAM",
    "route": "TOPICAL",
    "substance": "TRETINOIN"
  },
  {
    "form": "POWDER FOR SUSPENSION FOR INJECTION",
    "brand": "AVOXRED 100 MG POWDER FOR SUSPENSION FOR INJECTION",
    "route": "SC",
    "substance": "AZACITIDINE"
  },
  {
    "form": "TABLET",
    "brand": "AVROLEM 10 MG TABLET",
    "route": "ORAL",
    "substance": "EVEROLIMUS"
  },
  {
    "form": "TABLET",
    "brand": "AVROLEM 2.5 MG TABLET",
    "route": "ORAL",
    "substance": "EVEROLIMUS"
  },
  {
    "form": "TABLET",
    "brand": "AVROLEM 5 MG TABLET",
    "route": "ORAL",
    "substance": "EVEROLIMUS"
  },
  {
    "form": "POWDER FOR SOLUTION FOR INJECTION/INFUSION",
    "brand": "AXETINE 750 MG POWDER FOR SOLUTION FOR INJECTION/INFUSION",
    "route": "IV/IM",
    "substance": "CEFUROXIME SODIUM"
  },
  {
    "form": "NASAL SPRAY",
    "brand": "AYRUX 137/50 MCG/ACTUATION NASAL SPRAY",
    "route": "NASAL",
    "substance": "AZELASTINE HCL + FLUTICASONE PROPIONATE"
  },
  {
    "form": "LYOPHILIZED POWDER FOR INJECTION",
    "brand": "AZACITIDINE KOANAA 100 MG LYOPHILIZED POWDER FOR INJECTION",
    "route": "SC",
    "substance": "AZACITIDINE"
  },
  {
    "form": "POWDER FOR CONCENTRATE FOR SOLUTION",
    "brand": "AZACITIDINE SPC 100 MG POWDER FOR CONCENTRATE FOR SOLUTION",
    "route": "SC/IV",
    "substance": "AZACITIDINE"
  },
  {
    "form": "EYE DROPS",
    "brand": "AZARGA 10/5 MG/ML EYE DROPS",
    "route": "OPHTHALMIC",
    "substance": "BRINZOLAMIDE + TIMOLOL MALEATE"
  },
  {
    "form": "CREAM",
    "brand": "AZEBAT 20 % CREAM",
    "route": "TOPICAL",
    "substance": "AZELAIC ACID"
  },
  {
    "form": "CREAM",
    "brand": "AZECLEAR 20 % CREAM",
    "route": "TOPICAL",
    "substance": "AZELAIC ACID"
  },
  {
    "form": "NASAL SPRAY",
    "brand": "AZEMISTA™   137 / 50  MCG NASAL SPRAY",
    "route": "NASAL",
    "substance": "AZELASTINE HYDROCHLORIDE + FLUTICASONE PROPIONATE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "AZICURE 500 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "AZITHROMYCIN (AS DIHYDRATE)"
  },
  {
    "form": "FILM-COATED TABLET",
    "brand": "AZIJUB 500 MG FILM-COATED TABLET",
    "route": "ORAL",
    "substance": "AZITHROMYCIN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "AZIMAC 500 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "AZITHROMYCIN"
  },
  {
    "form": "POWDER FOR ORAL SUSPENSION",
    "brand": "AZI-ONCE 200 MG/5ML POWDER FOR ORAL SUSPENSION",
    "route": "ORAL",
    "substance": "AZITHROMYCIN"
  },
  {
    "form": "CAPSULE",
    "brand": "AZI-ONCE 250 MG CAPSULE",
    "route": "ORAL",
    "substance": "AZITHROMYCIN (AS DIHYDRATE)"
  },
  {
    "form": "TABLET",
    "brand": "AZIPRON 1 MG TABLET",
    "route": "ORAL",
    "substance": "RASAGILINE"
  },
  {
    "form": "CAPSULE",
    "brand": "AZOMAX 250 MG CAPSULE",
    "route": "ORAL",
    "substance": "AZITHROMYCIN"
  },
  {
    "form": "CAPSULE",
    "brand": "AZOMYCIN 250 MG CAPSULE",
    "route": "ORAL",
    "substance": "AZITHROMYCIN"
  },
  {
    "form": "VAGINAL CREAM",
    "brand": "AZONIT 1 % VAGINAL CREAM",
    "route": "VAGINAL",
    "substance": "ISOCONAZOLE NITRATE"
  },
  {
    "form": "CREAM",
    "brand": "AZONIT 1 % W/W CREAM",
    "route": "TOPICAL",
    "substance": "ISOCONAZOLE NITRATE"
  },
  {
    "form": "EYE DROPS",
    "brand": "AZOPT 10 MG/ML EYE DROPS",
    "route": "OPHTHALMIC",
    "substance": "BRINZOLAMIDE"
  },
  {
    "form": "ORAL SUSPENSION",
    "brand": "AZORD 125 MG/5ML ORAL SUSPENSION",
    "route": "ORAL",
    "substance": "CEFDINIR"
  },
  {
    "form": "CAPSULE",
    "brand": "AZORD 300 MG CAPSULE",
    "route": "ORAL",
    "substance": "CEFDINIR"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "AZTOLYP 10 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ATORVASTATIN CALCIUM TRIHYDRATE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "AZTOLYP 20 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ATORVASTATIN CALCIUM TRIHYDRATE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "AZTOLYP 40 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ATORVASTATIN CALCIUM TRIHYDRATE"
  },
  {
    "form": "TABLET",
    "brand": "AZULIX-2 2 MG TABLET",
    "route": "ORAL",
    "substance": "GLIMEPIRIDE"
  },
  {
    "form": "OROMUCOSAL SPRAY",
    "brand": "B.B.C 1.5/0.15/0.0413 G/100ML OROMUCOSAL SPRAY",
    "route": "ORAL",
    "substance": "BENZOCAINE + BENZYDAMINE HCL + CETALKONIUM CHLORIDE"
  },
  {
    "form": "IRRIGATION SOLUTION",
    "brand": "B.S.S. (BALANCED SALT SOLUTION)   IRRIGATION SOLUTION",
    "route": "OPHTHALMIC",
    "substance": "SODIUM CHLORIDE 6.4 MG/ML + SODIUM CITRATE + DIHYDRATE 1.7MG/ML + SODIUM ACETATE + TRIHYDRATE 3.9MG/ML + POTASSIUM CHLORIDE 0.75MG/ML + CACIUM CHLORIDE DIHYDRATE 0.48MG/ML + MAGNESIUM CHLORIDE HEXAHYDRATE 0.3MG/ML"
  },
  {
    "form": "ORAL SOLUTION",
    "brand": "BABYLYTE (ORS)   ORAL SOLUTION",
    "route": "ORAL",
    "substance": "DEXTROSE AS MONOHYDRATE 25G/L + SODIUM CHLORIDE 2.045G/L + POTASSIUM CITRATE 2.162 G/L + SODIUM CITRATE 0.980 G/L"
  },
  {
    "form": "TABLET",
    "brand": "BACLOCALM 10 MG TABLET",
    "route": "ORAL",
    "substance": "BACLOFEN"
  },
  {
    "form": "TABLET",
    "brand": "BACLOCALM 25 MG TABLET",
    "route": "ORAL",
    "substance": "BACLOFEN"
  },
  {
    "form": "TABLET",
    "brand": "BACLON 10 MG TABLET",
    "route": "ORAL",
    "substance": "BACLOFEN"
  },
  {
    "form": "TABLET",
    "brand": "BACLON 25 MG TABLET",
    "route": "ORAL",
    "substance": "BACLOFEN"
  },
  {
    "form": "POWDER FOR ORAL SUSPENSION",
    "brand": "BACTIL 125 MG/5ML POWDER FOR ORAL SUSPENSION",
    "route": "ORAL",
    "substance": "CEFDINIR"
  },
  {
    "form": "HARD CAPSULE",
    "brand": "BACTIL 300 MG HARD CAPSULE",
    "route": "ORAL",
    "substance": "CEFDINIR"
  },
  {
    "form": "IRRIGATION SOLUTION",
    "brand": "BALANCED SALT SOLUTION   IRRIGATION SOLUTION",
    "route": "TOPICAL",
    "substance": "SODIUM CHLORIDE 0.64G/100ML + POTASSIUM CHLORIDE 0.075G/100ML + CALCIUM CHLORIDE 0.048G/100ML + MAGNESIUM CHLORIDE 0.03G/ML + SODIUM ACETATE 0.39G/100ML + SODIUM CITRATE 0.17G/100ML"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "BASALOG ONE 100 IU/ML SOLUTION FOR INJECTION",
    "route": "SC",
    "substance": "INSULIN GLARGINE"
  },
  {
    "form": "SYRUP",
    "brand": "BATLOR 2.5 MG/5ML SYRUP",
    "route": "ORAL",
    "substance": "DESLORATADINE"
  },
  {
    "form": "CONCENTRATE FOR SOLUTION FOR INFUSION",
    "brand": "BAVENCIO 20 MG/ML CONCENTRATE FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "AVELUMAB"
  },
  {
    "form": "POWDER FOR CONCENTRATE FOR SOLUTION FOR INFUSION",
    "brand": "BAXDELA 300 MG POWDER FOR CONCENTRATE FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "DELAFLOXACIN MEGLUMINE"
  },
  {
    "form": "TABLET",
    "brand": "BAXDELA 450 MG TABLET",
    "route": "ORAL",
    "substance": "DELAFLOXACIN MEGLUMINE"
  },
  {
    "form": "POWDER AND SOLVENT FOR SUSPENSION FOR INJECTION",
    "brand": "BCG VACCINE (FREEZE DRIED)   POWDER AND SOLVENT FOR SUSPENSION FOR INJECTION",
    "route": "INTRADERMAL",
    "substance": "LIVE, ATTENUATED BCG VACCINE (BACILLUS CALMETTE GUERIN STRAIN) EACH 0.1 ML CONTAINS BETWEEN: 2 X 10⁵ AND 8 X 10⁵ CFU."
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "B-COR 10 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "BISOPROLOL FUMARATE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "B-COR 5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "BISOPROLOL FUMARATE"
  },
  {
    "form": "SUGAR COATED TABLET",
    "brand": "BECOZYME FORTE 50/25/15/15/10/0.15/0.01 MG SUGAR COATED TABLET",
    "route": "ORAL",
    "substance": "NICOTINAMIDUM + CALCIUM PANTOTHENATE + THIAMINE NITRATE + RIBOFLAVIN+ PYRIDOXINE\nHCL + BIOTIN+ CYANOCOBALAMIN"
  },
  {
    "form": "EYE DROPS",
    "brand": "BEGAN 0.03 % EYE DROPS",
    "route": "OPHTHALMIC",
    "substance": "BIMATOPROST"
  },
  {
    "form": "POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "brand": "BENEFIX 1000 IU POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "route": "IV",
    "substance": "NONACOG ALFA (RECOMBINAT COAGULATION FACTOR IX)"
  },
  {
    "form": "POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "brand": "BENEFIX 2000 IU POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "route": "IV",
    "substance": "NONACOG ALFA (RECOMBINAT COAGULATION FACTOR IX)"
  },
  {
    "form": "POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "brand": "BENEFIX 250 IU POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "route": "IV",
    "substance": "NONACOG ALFA (RECOMBINAT COAGULATION FACTOR IX)"
  },
  {
    "form": "POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "brand": "BENEFIX 500 IU POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "route": "IV",
    "substance": "NONACOG ALFA (RECOMBINAT COAGULATION FACTOR IX)"
  },
  {
    "form": "POWDER FOR CONCENTRATE FOR SOLUTION FOR INFUSION",
    "brand": "BENLYSTA 120 MG POWDER FOR CONCENTRATE FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "BELIMUMAB"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "BENLYSTA 200 MG SOLUTION FOR INJECTION",
    "route": "SC",
    "substance": "BELIMUMAB"
  },
  {
    "form": "POWDER FOR CONCENTRATE FOR SOLUTION FOR INFUSION",
    "brand": "BENLYSTA 400 MG POWDER FOR CONCENTRATE FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "BELIMUMAB"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "BENTIRA 1000 1000 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "LEVETIRACETAM"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "BENTIRA 500 500 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "LEVETIRACETAM"
  },
  {
    "form": "GASTRO RESISTANT TABLET",
    "brand": "BENTOSAC 20 MG GASTRO RESISTANT TABLET",
    "route": "GASTRO-RESISTANT TABLET",
    "substance": "PANTOPRAZOLE"
  },
  {
    "form": "GASTRO RESISTANT TABLET",
    "brand": "BENTOSAC 40 MG GASTRO RESISTANT TABLET",
    "route": "GASTRO-RESISTANT TABLET",
    "substance": "PANTOPRAZOLE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "BENVIR 0.5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ENTECAVIR MONOHYDRATE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "BENVIR 1 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ENTECAVIR MONOHYDRATE"
  },
  {
    "form": "GEL",
    "brand": "BENZAC AC 2.5 % GEL",
    "route": "TOPICAL",
    "substance": "BENZOYL PEROXIDE"
  },
  {
    "form": "GEL",
    "brand": "BENZAC AC 5 % GEL",
    "route": "TOPICAL",
    "substance": "BENZOYL PEROXIDE"
  },
  {
    "form": "SOLUTION FOR INJECTION IN PRE-FILLED SYRINGE",
    "brand": "BEOVU 120 MG/ML  SOLUTION FOR INJECTION IN PRE-FILLED SYRINGE",
    "route": "INTRAVITREAL",
    "substance": "BROLUCIZUMAB"
  },
  {
    "form": "TABLET",
    "brand": "BERGO 0.5 MG TABLET",
    "route": "ORAL",
    "substance": "CABERGOLINE"
  },
  {
    "form": "EFFERVESCENT TABLET",
    "brand": "BEROCCA CALCIUM AND MAGNESIUM   EFFERVESCENT TABLET",
    "route": "ORAL",
    "substance": "THIAMINE HCL 15MG + RIBOFLAVIN 15MG + PYRIDOXINE HCL 10MG + CYANOCOBALAMIN 10MCG + NICOTINAMIDE 50MG + PANTOTHENIC ACID 23MG + BIOTIN 150MCG + ASCORBIC ACID 1000MG + CALCIUM 100MG + MAGNESIUM 100MG"
  },
  {
    "form": "OPHTHALMIC SUSPENSION",
    "brand": "BESIVANCE 0.6 % OPHTHALMIC SUSPENSION",
    "route": "OPHTHALMIC",
    "substance": "BESIFLOXACIN"
  },
  {
    "form": "SOLUTION FOR INJECTION IN PRE-FILLED PEN",
    "brand": "BESREMI 250 MCG/0.5ML SOLUTION FOR INJECTION IN PRE-FILLED PEN",
    "route": "SC",
    "substance": "ROPEGINTERFERON-ALFA-2B"
  },
  {
    "form": "TABLET",
    "brand": "BE-STEDY 16 MG TABLET",
    "route": "ORAL",
    "substance": "BETAHISTINE DIHYDROCHLORIDE"
  },
  {
    "form": "TABLET",
    "brand": "BE-STEDY 8 MG TABLET",
    "route": "ORAL",
    "substance": "BETAHISTINE DIHYDROCHLORIDE"
  },
  {
    "form": "CREAM",
    "brand": "BETACORT 0.1/2 % W/W CREAM",
    "route": "TOPICAL",
    "substance": "BETAMETHASONE VALERATE + FUSIDIC ACID"
  },
  {
    "form": "CREAM",
    "brand": "BETADERM 0.1 % CREAM",
    "route": "TOPICAL",
    "substance": "BETAMETHASONE"
  },
  {
    "form": "VAGINAL GEL",
    "brand": "BETADINE 10 % W/W VAGINAL GEL",
    "route": "VAGINAL",
    "substance": "POVIDONE IODINE"
  },
  {
    "form": "PESSARY",
    "brand": "BETADINE 200 MG PESSARY",
    "route": "VAGINAL",
    "substance": "POVIDONE IODINE"
  },
  {
    "form": "VAGINAL SOLUTION",
    "brand": "BETADINE MEDICATED VAGINAL DOUCHE  10 % W/V VAGINAL SOLUTION",
    "route": "VAGINAL",
    "substance": "POVIDONE IODINE"
  },
  {
    "form": "VAGINAL SOLUTION",
    "brand": "BETADINE MEDICATED VAGINAL DOUCHE KIT 10 % W/V VAGINAL SOLUTION",
    "route": "VAGINAL",
    "substance": "POVIDONE IODINE"
  },
  {
    "form": "OROMUCOSAL SPRAY",
    "brand": "BETADINE THROAT SPRAY 0.45 %W/V OROMUCOSAL SPRAY",
    "route": "ORAL",
    "substance": "POVIDONE IODINE"
  },
  {
    "form": "POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "brand": "BETAFERON 250 MCG/ML POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "route": "SC",
    "substance": "RECOMBINANT INTERFERON BETA-1B"
  },
  {
    "form": "TABLET",
    "brand": "BETAGEN 16 MG TABLET",
    "route": "ORAL",
    "substance": "BETAHISTINE DIHYDROCHLORIDE"
  },
  {
    "form": "TABLET",
    "brand": "BETAGEN 8 MG TABLET",
    "route": "ORAL",
    "substance": "BETAHISTINE DIHYDROCHLORIDE"
  },
  {
    "form": "TABLET",
    "brand": "BETALOC ZOK 100 MG TABLET",
    "route": "ORAL",
    "substance": "METOPROLOL SUCCINATE"
  },
  {
    "form": "TABLET",
    "brand": "BETALOC ZOK 50 MG TABLET",
    "route": "ORAL",
    "substance": "METOPROLOL SUCCINATE"
  },
  {
    "form": "CREAM",
    "brand": "BETAMED 0.1 % W/W CREAM",
    "route": "TOPICAL",
    "substance": "BETAMETHASONE VALERATE"
  },
  {
    "form": "CREAM",
    "brand": "BETAMED-N 0.1/0.5 % W/W CREAM",
    "route": "TOPICAL",
    "substance": "BETAMETHASONE VALERATE + NEOMYCIN SULFATE"
  },
  {
    "form": "OINTMENT",
    "brand": "BETAMED-N 0.1/0.5 % W/W OINTMENT",
    "route": "TOPICAL",
    "substance": "BETAMETHASONE VALERATE + NEOMYCIN SULFATE"
  },
  {
    "form": "GARGLE/MOUTH WASH",
    "brand": "BETASEPT 1 %W/V GARGLE/MOUTH WASH",
    "route": "ORAL",
    "substance": "POVIDONE IODINE"
  },
  {
    "form": "VAGINAL DOUCHE",
    "brand": "BETASEPT 10 % W/V VAGINAL DOUCHE",
    "route": "VAGINAL",
    "substance": "POVIDONE IODINE"
  },
  {
    "form": "TABLET",
    "brand": "BETASERC 16 MG TABLET",
    "route": "ORAL",
    "substance": "BETAHISTINE DIHYDROCHLORIDE"
  },
  {
    "form": "TABLET",
    "brand": "BETASERC 8 MG TABLET",
    "route": "ORAL",
    "substance": "BETAHISTINE DIHYDROCHLORIDE"
  },
  {
    "form": "CREAM",
    "brand": "BETASONE 0.1 % W/W CREAM",
    "route": "TOPICAL",
    "substance": "BETAMETHASONE"
  },
  {
    "form": "OINTMENT",
    "brand": "BETASONE 0.1 % W/W OINTMENT",
    "route": "TOPICAL",
    "substance": "BETAMETHASONE VALERATE"
  },
  {
    "form": "TABLET",
    "brand": "BETASONE 0.5 MG TABLET",
    "route": "ORAL",
    "substance": "BETAMETHASONE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "BETATEN 100 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ATENOLOL"
  },
  {
    "form": "TABLET",
    "brand": "BETATEN 25 MG TABLET",
    "route": "ORAL",
    "substance": "ATENOLOL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "BETATEN 50 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ATENOLOL"
  },
  {
    "form": "TABLET",
    "brand": "BETAVERT 16 MG TABLET",
    "route": "ORAL",
    "substance": "BETAHISTINE DIHYDROCHLORIDE"
  },
  {
    "form": "TABLET",
    "brand": "BETAVERT 24 MG TABLET",
    "route": "ORAL",
    "substance": "BETAHISTINE DIHYDROCHLORIDE"
  },
  {
    "form": "TABLET",
    "brand": "BETAVERT 8 MG TABLET",
    "route": "ORAL",
    "substance": "BETAHISTINE DIHYDROCHLORIDE"
  },
  {
    "form": "CREAM",
    "brand": "BETAZOL 0.05/2 % W/W CREAM",
    "route": "TOPICAL",
    "substance": "BETAMETHASONE DIPROPIONATE + MICONAZOLE NITRATE"
  },
  {
    "form": "PROLONGED RELEASE FILM COATED TABLET",
    "brand": "BETMIGA 25 MG PROLONGED RELEASE FILM COATED TABLET",
    "route": "ORAL",
    "substance": "MIRABEGRON"
  },
  {
    "form": "PROLONGED RELEASE FILM COATED TABLET",
    "brand": "BETMIGA 50 MG PROLONGED RELEASE FILM COATED TABLET",
    "route": "ORAL",
    "substance": "MIRABEGRON"
  },
  {
    "form": "LOTION",
    "brand": "BETNOVATE 0.1 % LOTION",
    "route": "TOPICAL",
    "substance": "BETAMETHASONE VALERATE"
  },
  {
    "form": "CREAM",
    "brand": "BETNOVATE 0.1 % W/W CREAM",
    "route": "TOPICAL",
    "substance": "BETAMETHASONE VALERATE"
  },
  {
    "form": "SCALP APPLICATION",
    "brand": "BETNOVATE 0.1 %W/W SCALP APPLICATION",
    "route": "TOPICAL",
    "substance": "BETAMETHASONE VALERATE"
  },
  {
    "form": "SOLUTION FOR IV INJECTION/INFUSION",
    "brand": "BETOLAL 100 MG/20ML SOLUTION FOR IV INJECTION/INFUSION",
    "route": "IV",
    "substance": "LABETALOL HCL"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "BETOLINA  100 MG/20 ML SOLUTION FOR INJECTION",
    "route": "IM",
    "substance": "BUPIVACAINE HCL"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "BETOLINA  50 MG/20 ML SOLUTION FOR INJECTION",
    "route": "IM",
    "substance": "BUPIVACAINE HCL"
  },
  {
    "form": "SUSPENSION FOR INJECTION",
    "brand": "BETOLVEX 1 MG/ML SUSPENSION FOR INJECTION",
    "route": "IM",
    "substance": "CYANOCOBALAMIN"
  },
  {
    "form": "EYE DROPS",
    "brand": "BETOPTIC 0.5 % EYE DROPS",
    "route": "OPHTHALMIC",
    "substance": "BETAXOLOL HCL"
  },
  {
    "form": "CREAM",
    "brand": "BEVASON 0.1 % CREAM",
    "route": "TOPICAL",
    "substance": "BETAMETHASONE VALERATE"
  },
  {
    "form": "OINTMENT",
    "brand": "BEVASON 0.1 %W/W OINTMENT",
    "route": "TOPICAL",
    "substance": "BETAMETHASONE VALERATE"
  },
  {
    "form": "OINTMENT",
    "brand": "BEVASON-N 0.1/0.5 % W/W OINTMENT",
    "route": "TOPICAL",
    "substance": "BETAMETHASONE VALERATE + NEOMYCIN SULFATE"
  },
  {
    "form": "SOLUTION FOR INJECTION IN PRE-FILLED SYRINGE",
    "brand": "BEYFORTUS 100 MG/ML SOLUTION FOR INJECTION IN PRE-FILLED SYRINGE",
    "route": "IM",
    "substance": "NIRSEVIMAB"
  },
  {
    "form": "SOLUTION FOR INJECTION IN PRE-FILLED SYRINGE",
    "brand": "BEYFORTUS 50 MG/0.5ML SOLUTION FOR INJECTION IN PRE-FILLED SYRINGE",
    "route": "IM",
    "substance": "NIRSEVIMAB"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "BI-ACT 5/500 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "GLIBENCLAMIDE + METFORMIN HCL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "BICAMIDE 150 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "BICALUTAMIDE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "BICAMIDE 50 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "BICALUTAMIDE"
  },
  {
    "form": "POWDER AND SOLVENT FOR CONCENTRATE FOR SOLUTION FOR INFUSION",
    "brand": "BICNU 100 MG POWDER AND SOLVENT FOR CONCENTRATE FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "CARMUSTINE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "BIFRIL 30 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ZOFENOPRIL CALCIUM"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "BIFRIL 7.5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ZOFENOPRIL CALCIUM"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "BIFRIL PLUS 30/12.5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ZOFENOPRIL CALCIUM / HYDROCHLOROTHIAZIDE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "BIKTARVY 50/200/25 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "BICTEGRAVIR + EMTRICITABINE + TENOFOVIR ALAFENAMIDE"
  },
  {
    "form": "ORODISPERSIBLE TABLET",
    "brand": "BILAXTEN 10 MG ORODISPERSIBLE TABLET",
    "route": "ORAL",
    "substance": "BILASTINE"
  },
  {
    "form": "ORAL SOLUTION",
    "brand": "BILAXTEN 2.5 MG/ML ORAL SOLUTION",
    "route": "ORAL",
    "substance": "BILASTINE"
  },
  {
    "form": "TABLET",
    "brand": "BILAXTEN 20 MG TABLET",
    "route": "ORAL",
    "substance": "BILASTINE"
  },
  {
    "form": "TABLET",
    "brand": "BILAZAP 20 MG TABLET",
    "route": "ORAL",
    "substance": "BILASTINE"
  },
  {
    "form": "CONCENTRATE FOR SOLUTION FOR INFUSION/ INJECTION",
    "brand": "BILVARDI 250 MG CONCENTRATE FOR SOLUTION FOR INFUSION/ INJECTION",
    "route": "IV",
    "substance": "BILVALIRUDIN"
  },
  {
    "form": "SOLUTION FOR INJECTION IN PRE-FILLED PEN",
    "brand": "BIMZELX 160 MG/ML SOLUTION FOR INJECTION IN PRE-FILLED PEN",
    "route": "SC",
    "substance": "BIMEKIZUMAB"
  },
  {
    "form": "EFFERVESCENT TABLET",
    "brand": "BINOSTO 70 MG EFFERVESCENT TABLET",
    "route": "ORAL",
    "substance": "ALENDRONIC ACID"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "BIOCAFFCIT 10 MG/ML SOLUTION FOR INJECTION",
    "route": "IV/ORAL",
    "substance": "CAFFEINE CITRATE"
  },
  {
    "form": "ORAL SOLUTION",
    "brand": "BIOCAFFCIT 20 MG/ML ORAL SOLUTION",
    "route": "ORAL",
    "substance": "CAFFEINE CITRATE"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "BIOCAFFCIT 20 MG/ML SOLUTION FOR INJECTION",
    "route": "IV",
    "substance": "CAFFEINE CITRATE"
  },
  {
    "form": "TABLET",
    "brand": "BIOCARBON 250 MG TABLET",
    "route": "ORAL",
    "substance": "ACTIVATED CHARCOAL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "BIODAL 50000 IU FILM COATED TABLET",
    "route": "ORAL",
    "substance": "CHOLECALCIFEROL (VITAMIN D3)"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "BIOFFENE 20 MG/ML SOLUTION FOR INJECTION",
    "route": "IV",
    "substance": "CAFFEINE CITRATE"
  },
  {
    "form": "SOLUTION FOR I.M INJECTION",
    "brand": "BIOGEST 100 MG/2ML SOLUTION FOR I.M INJECTION",
    "route": "IM",
    "substance": "PROGESTERONE"
  },
  {
    "form": "PESSARY",
    "brand": "BIOGEST 200 MG PESSARY",
    "route": "RECTAL/VAGINAL",
    "substance": "PROGESTOGEN"
  },
  {
    "form": "PESSARY",
    "brand": "BIOGEST 400 MG PESSARY",
    "route": "RECTAL/VAGINAL",
    "substance": "PROGESTOGEN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "BI-PRETERAX ARGININE 10/2.5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "PERINDOPRIL ARGININE + INDAPAMIDE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "BI-PRETERAX ARGININE 5/1.25 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "PERINDOPRIL ARGININE + INDAPAMIDE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "BISOPRESS-10 10 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "BISOPROLOL FUMARATE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "BISOPRESS-5 5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "BISOPROLOL FUMARATE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "BISOPROL 10 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "BISPOPROLOL FUMARATE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "BISOPROL 5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "BISPOPROLOL FUMARATE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "BITERAL 500 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ORNIDAZOLE"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "BLEEDACEAS 0.1 MG/ML SOLUTION FOR INJECTION",
    "route": "IV/IM",
    "substance": "CARBETOCIN"
  },
  {
    "form": "POWDER FOR CONCENTRATE FOR SOLUTION FOR INFUSION",
    "brand": "BLENREP 100 MG POWDER FOR CONCENTRATE FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "BELANTAMAB MAFODOTIN"
  },
  {
    "form": "POWDER FOR CONCENTRATE FOR SOLUTION FOR INFUSION",
    "brand": "BLENREP 70 MG POWDER FOR CONCENTRATE FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "BELANTAMAB MAFODOTIN"
  },
  {
    "form": "SUSPENSION FOR INTRATRACHEAL ADMINISTRATION",
    "brand": "BLES   SUSPENSION FOR INTRATRACHEAL ADMINISTRATION",
    "route": "INTRATRACHEAL",
    "substance": "PHOSPHOLIPID 27 MG/ML, SURFACTANT-ASSOCIATED PROTEINS B AND C 176-500 MCG/ML"
  },
  {
    "form": "POWDER FOR CONCENTRATE FOR SOLUTION FOR INFUSION",
    "brand": "BLINCYTO 35 MCG POWDER FOR CONCENTRATE FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "BLINATUMOMAB"
  },
  {
    "form": "TABLET",
    "brand": "BLOPRESS 16 MG TABLET",
    "route": "ORAL",
    "substance": "CANDESARTAN CILEXETIL"
  },
  {
    "form": "TABLET",
    "brand": "BLOPRESS 8 MG TABLET",
    "route": "ORAL",
    "substance": "CANDESARTAN CILEXETIL"
  },
  {
    "form": "TABLET",
    "brand": "BLOPRESS PLUS 16/12.5 MG TABLET",
    "route": "ORAL",
    "substance": "CANDESARTAN CILEXETIL + HYDROCHLOROTHIAZIDE"
  },
  {
    "form": "TABLET",
    "brand": "BLOPRESS PLUS 8/12.5 MG TABLET",
    "route": "ORAL",
    "substance": "CANDESARTAN CILEXETIL + HYDROCHLOROTHIAZIDE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "BLUEVAL 450 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "VALGANCICLOVIR"
  },
  {
    "form": "ORAL DROPS",
    "brand": "BLUM-D 3000 IU ORAL DROPS",
    "route": "ORAL",
    "substance": "VITAMIN D3 1.0 MIU/G 5011574 HSE."
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "BLUM-D 50000 IU FILM COATED TABLET",
    "route": "ORAL",
    "substance": "VITAMIN D3 1.0 MIU/G 5011574 HSE."
  },
  {
    "form": "PRESSURISED INHALATION, SUSPENSION",
    "brand": "BOCACORT-S 250 MCG PRESSURISED INHALATION, SUSPENSION",
    "route": "INHALATION",
    "substance": "FLUTICASONE PROPIONATE"
  },
  {
    "form": "GEL",
    "brand": "BONJELA 0.01/8.714 % W/W GEL",
    "route": "TOPICAL",
    "substance": "CETALKONIUM CHLORIDE + CHOLINE SALICYLATE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "BONVIVA 150 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "IBANDRONIC ACID"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "BONVIVA 3 MG/3ML SOLUTION FOR INJECTION",
    "route": "IV",
    "substance": "IBANDRONIC ACID"
  },
  {
    "form": "SUSPENSION FOR INJECTION IN PRE-FILLED SYRINGE",
    "brand": "BOOSTRIX   SUSPENSION FOR INJECTION IN PRE-FILLED SYRINGE",
    "route": "IM",
    "substance": "DIPTHERIA TOXOID NLT 2IU/0.5ML + TETANUS TOXOID NLT 20IU/0.5ML + PERTUSSIS TOXOID 8MCG/0.5ML + FILAMENTOUS HEMAGGLUTININ 8MCG/0.5ML + PERTACTIN 2.5MCG/0.5ML"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "BORTADA 2.5 MG/ML SOLUTION FOR INJECTION",
    "route": "IV/SC",
    "substance": "BORTEZOMIB (AS MANNITOL BORONIC ESTER)"
  },
  {
    "form": "POWDER FOR SOLUTION FOR INJECTION",
    "brand": "BORTEZOMIB KOANAA 3.5 MG POWDER FOR SOLUTION FOR INJECTION",
    "route": "IV/SC",
    "substance": "BORTEZOMIB (AS MANNITOL BORONIC ESTER)"
  },
  {
    "form": "POWDER FOR SOLUTION FOR INJECTION",
    "brand": "BORTEZOMIB SPC 3.5 MG POWDER FOR SOLUTION FOR INJECTION",
    "route": "IV/SC",
    "substance": "BORTEZOMB"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "BORTRAC 3.5 MG/1.4 ML SOLUTION FOR INJECTION",
    "route": "IV/SC",
    "substance": "BORTEZOMIB"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "BOSULIF 100 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "BOSUTINIB"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "BOSULIF 400 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "BOSUTINIB"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "BOSULIF 500 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "BOSUTINIB"
  },
  {
    "form": "SHAMPOO",
    "brand": "BOTADERM 2 % W/W SHAMPOO",
    "route": "TOPICAL",
    "substance": "KETOCONAZOLE"
  },
  {
    "form": "POWDER FOR SOLUTION FOR INJECTION",
    "brand": "BOTOX 100 ALLERGAN UNITS POWDER FOR SOLUTION FOR INJECTION",
    "route": "IM/ID",
    "substance": "BOTULINUM TOXIN TYPE A (FROM CLOSTRIDIUM BOTULINUM)"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "BRADIREM 5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "IVABRADINE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "BRADIREM 7.5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "IVABRADINE"
  },
  {
    "form": "HARD CAPSULE",
    "brand": "BRAFTOVI 50 MG HARD CAPSULE",
    "route": "ORAL",
    "substance": "ENCORAFENIB"
  },
  {
    "form": "HARD CAPSULE",
    "brand": "BRAFTOVI 75 MG HARD CAPSULE",
    "route": "ORAL",
    "substance": "ENCORAFENIB"
  },
  {
    "form": "NEBULISER SOLUTION",
    "brand": "BRAMITOB 300 MG/4ML NEBULISER SOLUTION",
    "route": "INHALATION",
    "substance": "TOBRAMYCIN"
  },
  {
    "form": "PRESSURISED INHALATION, SUSPENSION",
    "brand": "BREZTRI AEROSPHERE 5/7.2/160 MCG PRESSURISED INHALATION, SUSPENSION",
    "route": "INHALATION",
    "substance": "FORMOTEROL FUMARATE DIHYDRATE + GLYCOPYRRONIUM + BUDESONIDE"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "BRIDION 100 MG/ML SOLUTION FOR INJECTION",
    "route": "IV",
    "substance": "SUGAMMADEX SODIUM"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "BRILINTA 90 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "TICAGRELOR"
  },
  {
    "form": "EYE DROPS",
    "brand": "BRIMO 0.2 % W/V EYE DROPS",
    "route": "OPHTHALMIC",
    "substance": "BRIMONIDINE TARTRATE"
  },
  {
    "form": "TOPICAL GEL",
    "brand": "BRIMONDALOUS 0.33 % TOPICAL GEL",
    "route": "TOPICAL",
    "substance": "BRIMONIDINE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "BRINTELLIX 10 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "VORTIOXTINE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "BRINTELLIX 20 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "VORTIOXTINE"
  },
  {
    "form": "EYE DROPS",
    "brand": "BROFIX 0.09 % W/V EYE DROPS",
    "route": "OPHTHALMIC",
    "substance": "BROFENAC"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "BRONCAST 10 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "MONTELUKAST SODIUM"
  },
  {
    "form": "CHEWABLE TABLET",
    "brand": "BRONCAST 5 MG CHEWABLE TABLET",
    "route": "ORAL",
    "substance": "MONTELUKAST SODIUM"
  },
  {
    "form": "ORAL SOLUTION",
    "brand": "BRONCHICUM ELIXIR S 2.5/5 G/100G ORAL SOLUTION",
    "route": "ORAL",
    "substance": "PRIMULA ROOT LIQUID EXTRACT + THYME FLUID EXTRACT"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "BRONCHOFAST 10 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "MONTELUKAST SODIUM"
  },
  {
    "form": "SYRUP",
    "brand": "BRONCHOLAR 1.25/7.5/7.5/50 MG/5ML SYRUP",
    "route": "ORAL",
    "substance": "CHLORPHENIRAMINE MALEATE + DEXTROAMPHETAMINE + EPHEDRINE HCL + GUAIPHENESIN"
  },
  {
    "form": "SYRUP",
    "brand": "BRONCHOPHANE 5/6.25/7.5/50 MG/5ML SYRUP",
    "route": "ORAL",
    "substance": "DIPHENHYDRAMINE HCL + DEXTROMETHORPHAN HYDROBROMIDE + EPHEDRINE HCL + GUAIPHENESIN"
  },
  {
    "form": "CAPSULE",
    "brand": "BRONCHO-VAXOM ADULT 7 MG CAPSULE",
    "route": "ORAL",
    "substance": "STANDARIZED LYOPHILIZED BACTERIAL LYSATES"
  },
  {
    "form": "CAPSULE",
    "brand": "BRONCHO-VAXOM CHILDREN 3.5 MG CAPSULE",
    "route": "ORAL",
    "substance": "STANDARIZED LYOPHILIZED BACTERIAL LYSATES"
  },
  {
    "form": "NEBULIZER SOLUTION",
    "brand": "BRONCHOVENT 5 MG/ML NEBULIZER SOLUTION",
    "route": "INHALATION",
    "substance": "SALBUTAMOL SULFATE"
  },
  {
    "form": "SYRUP",
    "brand": "BRONCLYN 1.5 MG/5ML SYRUP",
    "route": "ORAL",
    "substance": "TERBUTALINE SULFATE"
  },
  {
    "form": "SYRUP",
    "brand": "BRONKOSPAN 4/50/2 MG/5ML SYRUP",
    "route": "ORAL",
    "substance": "BROMHEXINE HCL + GUAIFENESIN + SALBUTAMOL SULFATE"
  },
  {
    "form": "SYRUP",
    "brand": "BRUFEN 100 MG/5ML SYRUP",
    "route": "ORAL",
    "substance": "IBUPROFEN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "BRUFEN 400 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "IBUPROFEN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "BRUFEN 600 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "IBUPROFEN"
  },
  {
    "form": "GRANULES FOR ORAL SOLUTION",
    "brand": "BRUFEN 600 MG GRANULES FOR ORAL SOLUTION",
    "route": "ORAL",
    "substance": "IBUPROFEN"
  },
  {
    "form": "TABLET",
    "brand": "BRUFEN RETARD 800 MG TABLET",
    "route": "ORAL",
    "substance": "IBUPROFEN"
  },
  {
    "form": "CAPSULE",
    "brand": "BRUKINSA 80 MG CAPSULE",
    "route": "ORAL",
    "substance": "ZANUBRUTINIB"
  },
  {
    "form": "INHALATION POWDER",
    "brand": "BUFOMIX EASYHALER 160/4.5 MCG INHALATION POWDER",
    "route": "INHALATION",
    "substance": "BUDESONIDE + FORMOTEROL FUMARATE DIHYDRATE"
  },
  {
    "form": "INHALATION POWDER",
    "brand": "BUFOMIX EASYHALER 320/9 MCG INHALATION POWDER",
    "route": "INHALATION",
    "substance": "BUDESONIDE + FORMOTEROL FUMARATE DIHYDRATE"
  },
  {
    "form": "SUGAR COATED TABLET",
    "brand": "BUSCOPAN 10 MG SUGAR COATED TABLET",
    "route": "ORAL",
    "substance": "HYOSCINE-N-BUTYL BROMIDE"
  },
  {
    "form": "CONCENTRATE FOR SOLUTION FOR INFUSION",
    "brand": "BUSULFAN TILLOMED 6 MG/ML CONCENTRATE FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "BUSULFAN"
  },
  {
    "form": "CREAM",
    "brand": "BUTAFYL CREAM 1 %W/W CREAM",
    "route": "TOPICAL",
    "substance": "BUTENAFINE HYDROCHLORIDE"
  },
  {
    "form": "NEBULISER SOLUTION",
    "brand": "BUTALIN 0.5 % NEBULISER SOLUTION",
    "route": "INHALATION",
    "substance": "SALBUTAMOL SULPHATE"
  },
  {
    "form": "PRESSURISED INHALATION",
    "brand": "BUTALIN 100 MCG PRESSURISED INHALATION",
    "route": "INHALATION",
    "substance": "SALBUTAMOL SULFATE"
  },
  {
    "form": "TABLET",
    "brand": "BUTALIN 2 MG TABLET",
    "route": "ORAL",
    "substance": "SALBUTAMOL SULFATE"
  },
  {
    "form": "SYRUP",
    "brand": "BUTALIN 2 MG/5ML SYRUP",
    "route": "ORAL",
    "substance": "SALBUTAMOL SULFATE"
  },
  {
    "form": "TABLET",
    "brand": "BUTALIN 4 MG TABLET",
    "route": "ORAL",
    "substance": "SALBUTAMOL SULFATE"
  },
  {
    "form": "TRANSDERMAL PATCH",
    "brand": "BUTRANS 10 MCG/HR TRANSDERMAL PATCH",
    "route": "TOPICAL",
    "substance": "BUPRENORPHINE"
  },
  {
    "form": "TRANSDERMAL PATCH",
    "brand": "BUTRANS 20 MCG/HR TRANSDERMAL PATCH",
    "route": "TOPICAL",
    "substance": "BUPRENORPHINE"
  },
  {
    "form": "TRANSDERMAL PATCH",
    "brand": "BUTRANS 5 MCG/HR TRANSDERMAL PATCH",
    "route": "TOPICAL",
    "substance": "BUPRENORPHINE"
  },
  {
    "form": "PROLONGED RELEASE SUSPENSION FOR INJECTION",
    "brand": "BYANNLI 1000 MG PROLONGED RELEASE SUSPENSION FOR INJECTION",
    "route": "IM",
    "substance": "PALIPERIDONE"
  },
  {
    "form": "PROLONGED RELEASE SUSPENSION FOR INJECTION",
    "brand": "BYANNLI 700 MG PROLONGED RELEASE SUSPENSION FOR INJECTION",
    "route": "IM",
    "substance": "PALIPERIDONE"
  },
  {
    "form": "HARD CAPSULES",
    "brand": "BYLVAY 1200 MCG HARD CAPSULES",
    "route": "ORAL",
    "substance": "ODEVIXIBAT"
  },
  {
    "form": "HARD CAPSULES",
    "brand": "BYLVAY 200 MCG HARD CAPSULES",
    "route": "ORAL",
    "substance": "ODEVIXIBAT"
  },
  {
    "form": "HARD CAPSULES",
    "brand": "BYLVAY 400 MCG HARD CAPSULES",
    "route": "ORAL",
    "substance": "ODEVIXIBAT"
  },
  {
    "form": "HARD CAPSULES",
    "brand": "BYLVAY 600 MCG HARD CAPSULES",
    "route": "ORAL",
    "substance": "ODEVIXIBAT"
  },
  {
    "form": "CONCENTRATE FOR SOLUTION FOR INFUSION",
    "brand": "CABAZITAXEL EVER PHARMA 45 MG/4.5ML CONCENTRATE FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "CABAZITAXEL"
  },
  {
    "form": "CONCENTRATE FOR SOLUTION FOR INFUSION",
    "brand": "CABAZITAXEL EVER PHARMA 60 MG/6ML CONCENTRATE FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "CABAZITAXEL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "CABOMETYX 20 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "CABOZANTINIB"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "CABOMETYX 40 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "CABOZANTINIB"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "CABOMETYX 60 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "CABOZANTINIB"
  },
  {
    "form": "CONCENTRATE FOR SOLUTION FOR INFUSION",
    "brand": "CAELYX PEGYLATED LIPOSOMAL 2 MG/ML CONCENTRATE FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "DOXORUBICIN HCL"
  },
  {
    "form": "SOLUTION FOR IV INFUSION AND ORAL SOLUTION",
    "brand": "CAFFATE 60 MG/3ML SOLUTION FOR IV INFUSION AND ORAL SOLUTION",
    "route": "IV/ORAL",
    "substance": "CAFFEINE CITRATE"
  },
  {
    "form": "TABLET",
    "brand": "CALCIGARD RETARD 20 MG TABLET",
    "route": "ORAL",
    "substance": "NIFEDIPINE"
  },
  {
    "form": "SOLUTION FOR INFUSION",
    "brand": "CALCIUM CHLORIDE 10% W/V INTRAVENOUS INFUSION 10 % W/V SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "CALCIUM CHLORIDE"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "CALCIUM GLUCONATE 10% W/V 10 % SOLUTION FOR INJECTION",
    "route": "IV/IM",
    "substance": "CALCIUM GLUCONATE"
  },
  {
    "form": "EFFERVESCENT TABLET",
    "brand": "CAL-C-VITA 250/300/15/1000   MG/IU/MG/MG EFFERVESCENT TABLET",
    "route": "ORAL",
    "substance": "CALCIUM 250MG + COLECALCIFEROL 300IU + PYRIDOXINE HCL 15MG + ASCORBIC ACID 1G"
  },
  {
    "form": "CREAM",
    "brand": "CALMAR 10 % W/W CREAM",
    "route": "TOPICAL",
    "substance": "ZINC OXIDE"
  },
  {
    "form": "CAPSULE",
    "brand": "CALQUENCE 100 MG CAPSULE",
    "route": "ORAL",
    "substance": "ACALABRUTINIB"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "CALQUENCE 100 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ACALABRUTINIB"
  },
  {
    "form": "SYRUP",
    "brand": "CALSYR 1.437 + 0.295 G/5ML SYRUP",
    "route": "ORAL",
    "substance": "CALCIUM GLUBIONATE + CALCIUM LACTOBIONATE"
  },
  {
    "form": "CONCENTRATE FOR SOLUTION FOR INFUSION",
    "brand": "CAMPTO 100 MG/5ML CONCENTRATE FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "IRINOTECAN HCL TRIHYDRATE"
  },
  {
    "form": "CONCENTRATE FOR SOLUTION FOR INFUSION",
    "brand": "CAMPTO 40 MG/2ML CONCENTRATE FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "IRINOTECAN HCL TRIHYDRATE"
  },
  {
    "form": "HARD CAPSULE",
    "brand": "CAMZYOS 10 MG HARD CAPSULE",
    "route": "ORAL",
    "substance": "MAVACAMTEN"
  },
  {
    "form": "HARD CAPSULE",
    "brand": "CAMZYOS 15 MG HARD CAPSULE",
    "route": "ORAL",
    "substance": "MAVACAMTEN"
  },
  {
    "form": "HARD CAPSULE",
    "brand": "CAMZYOS 2.5 MG HARD CAPSULE",
    "route": "ORAL",
    "substance": "MAVACAMTEN"
  },
  {
    "form": "HARD CAPSULE",
    "brand": "CAMZYOS 5 MG HARD CAPSULE",
    "route": "ORAL",
    "substance": "MAVACAMTEN"
  },
  {
    "form": "POWDER FOR CONCENTRATE FOR SOLUTION FOR INFUSION",
    "brand": "CANCIDAS 50 MG POWDER FOR CONCENTRATE FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "CASPOFUNGIN ACETATE"
  },
  {
    "form": "POWDER FOR CONCENTRATE FOR SOLUTION FOR INFUSION",
    "brand": "CANCIDAS 70 MG POWDER FOR CONCENTRATE FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "CASPOFUNGIN ACETATE"
  },
  {
    "form": "CAPSULE",
    "brand": "CANDEUR 150 MG CAPSULE",
    "route": "ORAL",
    "substance": "FLUCONAZOLE"
  },
  {
    "form": "CREAM",
    "brand": "CANDID 1 %W/W CREAM",
    "route": "TOPICAL",
    "substance": "CLOTRIMAZOLE"
  },
  {
    "form": "POWDER",
    "brand": "CANDID DUSTING POWDER 1 %W/W POWDER",
    "route": "TOPICAL",
    "substance": "CLOTRIMAZOLE"
  },
  {
    "form": "CAPSULE",
    "brand": "CANDIVAST 150 MG CAPSULE",
    "route": "ORAL",
    "substance": "FLUCONAZOLE"
  },
  {
    "form": "CAPSULE",
    "brand": "CANDIVAST 50 MG CAPSULE",
    "route": "ORAL",
    "substance": "FLUCONAZOLE"
  },
  {
    "form": "CREAM",
    "brand": "CANDIZOLE 2 % CREAM",
    "route": "TOPICAL",
    "substance": "MICONAZOLE NITRATE"
  },
  {
    "form": "CUTANEOUS POWDER",
    "brand": "CANDIZOLE 2 % CUTANEOUS POWDER",
    "route": "TOPICAL",
    "substance": "MICONAZOLE NITRATE"
  },
  {
    "form": "VAGINAL CREAM",
    "brand": "CANDIZOLE 2 % VAGINAL CREAM",
    "route": "VAGINAL",
    "substance": "MICONAZOLE NITRATE"
  },
  {
    "form": "CREAM",
    "brand": "CANESTEN 1 % CREAM",
    "route": "TOPICAL",
    "substance": "CLOTRIMAZOLE"
  },
  {
    "form": "CUTANEOUS SOLUTION",
    "brand": "CANESTEN 1 % CUTANEOUS SOLUTION",
    "route": "TOPICAL",
    "substance": "CLOTRIMAZOLE"
  },
  {
    "form": "VAGINAL TABLET",
    "brand": "CANESTEN 100 MG VAGINAL TABLET",
    "route": "VAGINAL",
    "substance": "CLOTRIMAZOLE"
  },
  {
    "form": "VAGINAL TABLET",
    "brand": "CANESTEN 500 MG VAGINAL TABLET",
    "route": "VAGINAL",
    "substance": "CLOTRIMAZOLE"
  },
  {
    "form": "POWDER FOR SOLUTION FOR INFUSION",
    "brand": "CANGETRA 50 MG POWDER FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "CASPOFUNGIN ACETATE"
  },
  {
    "form": "POWDER FOR SOLUTION FOR INFUSION",
    "brand": "CANGETRA 70 MG POWDER FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "CASPOFUNGIN ACETATE"
  },
  {
    "form": "POWDER FOR CONCENTRATE FOR SOLUTION FOR INFUSION",
    "brand": "CANGIN 50 MG POWDER FOR CONCENTRATE FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "CASPOFUNGIN ACETATE"
  },
  {
    "form": "POWDER FOR CONCENTRATE FOR SOLUTION FOR INFUSION",
    "brand": "CANGIN 70 MG POWDER FOR CONCENTRATE FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "CASPOFUNGIN ACETATE"
  },
  {
    "form": "POWDER FOR INJECTION",
    "brand": "CANHERA 440 MG POWDER FOR INJECTION",
    "route": "IV",
    "substance": "TRASTUZUMAB"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "CAPECITABINE KOANAA  500 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "CAPECITABINE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "CAPECITABINE SPC 500 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "CAPECITABINE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "CAPIIBINE 500 500 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "CAPECITABINE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "CAPILLO 450/50 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "DIOSMIN + HESPERIDIN"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "CAPVAXIVE 0.5 ML SOLUTION FOR INJECTION",
    "route": "IM",
    "substance": "1 DOSE (0.5 ML) CONTAINS 4 MCG OF PNEUMOCOCCAL POLYSACCHARIDE FOR SEROTYPES 3, 6A, 7F, 8, 9N, 10A, 11A, 12F, 15A, DE-O-ACETYLATED TYPE 15B, 16F, 17F, 19A, 20A, 22F, 23A, 23B, 24F, 31, 33F AND 35B CONJUGATED TO CRM197 CARRIER PROTEIN."
  },
  {
    "form": "DISPERSIBLE TABLET",
    "brand": "CARBAGLU 200 MG DISPERSIBLE TABLET",
    "route": "ORAL",
    "substance": "CARGLUMIC ACID"
  },
  {
    "form": "TABLET",
    "brand": "CARBATOL 200 MG TABLET",
    "route": "ORAL",
    "substance": "CARBAMAZEPINE"
  },
  {
    "form": "GEL",
    "brand": "CARBOSAN 2 % GEL",
    "route": "TOPICAL",
    "substance": "CARBENOXOLONE SODIUM"
  },
  {
    "form": "TABLET",
    "brand": "CARDOZ 12.5 MG TABLET",
    "route": "ORAL",
    "substance": "CARVEDILOL"
  },
  {
    "form": "TABLET",
    "brand": "CARDOZ 25 MG TABLET",
    "route": "ORAL",
    "substance": "CARVEDILOL"
  },
  {
    "form": "TABLET",
    "brand": "CARDOZ 6.25 MG TABLET",
    "route": "ORAL",
    "substance": "CARVEDILOL"
  },
  {
    "form": "TABLET",
    "brand": "CARDURA 1 MG TABLET",
    "route": "ORAL",
    "substance": "DOXAZOSIN"
  },
  {
    "form": "TABLET",
    "brand": "CARDURA 4 MG TABLET",
    "route": "ORAL",
    "substance": "DOXAZOSIN"
  },
  {
    "form": "CAPSULE",
    "brand": "CARTIMOV 50 MG CAPSULE",
    "route": "ORAL",
    "substance": "DIACEREIN"
  },
  {
    "form": "SUSPENSION FOR INFUSION",
    "brand": "CASGEVY 4 - 13 × 10⁶ CD34⁺ CELLS ML SUSPENSION FOR INFUSION",
    "route": "IV",
    "substance": "EXAGAMGLOGENE AUTOTEMCEL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "CASODEX 150 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "BICALUTAMIDE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "CASODEX 50 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "BICALUTAMIDE"
  },
  {
    "form": "SUGAR COATED TABLET",
    "brand": "CATAFLAM 50 MG SUGAR COATED TABLET",
    "route": "ORAL",
    "substance": "DICLOFENAC POTASSIUM"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "CAVERTA 100 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "SILDENAFIL CITRATE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "CAVERTA 50 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "SILDENAFIL CITRATE"
  },
  {
    "form": "CAPSULE",
    "brand": "CEBATIX 200 MG CAPSULE",
    "route": "ORAL",
    "substance": "CELECOXIB"
  },
  {
    "form": "CAPSULE",
    "brand": "CEFADRIL 500 MG CAPSULE",
    "route": "ORAL",
    "substance": "CEFADROXIL MONOHYDRATE"
  },
  {
    "form": "POWDER FOR SOLUTION FOR INJECTION/INFUSION",
    "brand": "CEFEPIME-VENUS 1 G POWDER FOR SOLUTION FOR INJECTION/INFUSION",
    "route": "IV/IM",
    "substance": "CEFEPIME"
  },
  {
    "form": "ORAL SUSPENSION",
    "brand": "CEFIM 100 MG/5ML ORAL SUSPENSION",
    "route": "ORAL",
    "substance": "CEFIXIME"
  },
  {
    "form": "CAPSULE",
    "brand": "CEFIM 200 200 MG CAPSULE",
    "route": "ORAL",
    "substance": "CEFIXIME"
  },
  {
    "form": "CAPSULE",
    "brand": "CEFIM 400 400 MG CAPSULE",
    "route": "ORAL",
    "substance": "CEFIXIME"
  },
  {
    "form": "ORAL SUSPENSION",
    "brand": "CEFIX 100 MG/5ML ORAL SUSPENSION",
    "route": "ORAL",
    "substance": "CEFIXIME"
  },
  {
    "form": "CAPSULE",
    "brand": "CEFIX 200 MG CAPSULE",
    "route": "ORAL",
    "substance": "CEFIXIME"
  },
  {
    "form": "CAPSULE",
    "brand": "CEFIX 400 MG CAPSULE",
    "route": "ORAL",
    "substance": "CEFIXIME"
  },
  {
    "form": "TABLET",
    "brand": "CEFODOX 100 MG TABLET",
    "route": "ORAL",
    "substance": "CEFPODOXIME PROXETIL"
  },
  {
    "form": "TABLET",
    "brand": "CEFODOX 200 MG TABLET",
    "route": "ORAL",
    "substance": "CEFPODOXIME PROXETIL"
  },
  {
    "form": "POWDER FOR SOLUTION FOR INJECTION",
    "brand": "CEFOTAX 1 G POWDER FOR SOLUTION FOR INJECTION",
    "route": "IV/IM",
    "substance": "CEFOTAXIME"
  },
  {
    "form": "POWDER FOR SOLUTION FOR INJECTION",
    "brand": "CEFOTAX 500 MG POWDER FOR SOLUTION FOR INJECTION",
    "route": "IV/IM",
    "substance": "CEFOTAXIME"
  },
  {
    "form": "TABLET",
    "brand": "CEFOVEX 500 MG TABLET",
    "route": "ORAL",
    "substance": "CEFUROXIME AXETIL"
  },
  {
    "form": "POWDER FOR ORAL SUSPENSION",
    "brand": "CEFPO 100 100 MG/5ML POWDER FOR ORAL SUSPENSION",
    "route": "ORAL",
    "substance": "CEFPODOXIME PROXETIL"
  },
  {
    "form": "TABLET",
    "brand": "CEFPO-100 100 MG TABLET",
    "route": "ORAL",
    "substance": "CEFPODOXIME PROXETIL"
  },
  {
    "form": "TABLET",
    "brand": "CEFPO-200 200 MG TABLET",
    "route": "ORAL",
    "substance": "CEFPODOXIME PROXETIL"
  },
  {
    "form": "POWDER FOR ORAL SUSPENSION",
    "brand": "CEFPROZ 125 MG/5ML POWDER FOR ORAL SUSPENSION",
    "route": "ORAL",
    "substance": "CEFPROZIL"
  },
  {
    "form": "POWDER FOR ORAL SUSPENSION",
    "brand": "CEFPROZ 250 MG/5ML POWDER FOR ORAL SUSPENSION",
    "route": "ORAL",
    "substance": "CEFPROZIL"
  },
  {
    "form": "CAPSULE",
    "brand": "CEFRAMED 500 MG CAPSULE",
    "route": "ORAL",
    "substance": "CEFRADINE"
  },
  {
    "form": "POWDER FOR ORAL SUSPENSION",
    "brand": "CEFRIN 125 MG/5ML POWDER FOR ORAL SUSPENSION",
    "route": "ORAL",
    "substance": "CEFALEXIN MONOHYDRATE"
  },
  {
    "form": "CAPSULE",
    "brand": "CEFRIN 250 MG CAPSULE",
    "route": "ORAL",
    "substance": "CEFALEXIN MONOHYDRATE"
  },
  {
    "form": "POWDER FOR ORAL SUSPENSION",
    "brand": "CEFRIN 250 MG/5ML POWDER FOR ORAL SUSPENSION",
    "route": "ORAL",
    "substance": "CEFALEXIN MONOHYDRATE"
  },
  {
    "form": "CAPSULE",
    "brand": "CEFRIN 500 MG CAPSULE",
    "route": "ORAL",
    "substance": "CEFALEXIN MONOHYDRATE"
  },
  {
    "form": "POWDER FOR SOLUTION FOR INJECTION",
    "brand": "CEFTRIAXONE-TABUK 1 G POWDER FOR SOLUTION FOR INJECTION",
    "route": "IM",
    "substance": "CEFTRIAXONE SODIUM"
  },
  {
    "form": "POWDER FOR SOLUTION FOR INJECTION",
    "brand": "CEFTRIAXONE-TABUK 1 G POWDER FOR SOLUTION FOR INJECTION",
    "route": "IV",
    "substance": "CEFTRIAXONE SODIUM"
  },
  {
    "form": "POWDER FOR SOLUTION FOR INJECTION",
    "brand": "CEFTRIAXONE-TABUK 500 MG POWDER FOR SOLUTION FOR INJECTION",
    "route": "IM",
    "substance": "CEFTRIAXONE SODIUM"
  },
  {
    "form": "POWDER FOR SOLUTION FOR INJECTION",
    "brand": "CEFTRIAXONE-TABUK 500 MG POWDER FOR SOLUTION FOR INJECTION",
    "route": "IV",
    "substance": "CEFTRIAXONE SODIUM"
  },
  {
    "form": "POWDER FOR SOLUTION FOR INJECTION",
    "brand": "CEFTRISWISS 1 GM POWDER FOR SOLUTION FOR INJECTION",
    "route": "IM/IV",
    "substance": "CEFTRIAXONE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "CEFUTIL 250 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "CEFUROXIME AXETIL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "CEFUTIL 500 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "CEFUROXIME AXETIL"
  },
  {
    "form": "TABLET",
    "brand": "CEFUZIME 250 MG  TABLET",
    "route": "ORAL",
    "substance": "CEFUROXIME AXETIL"
  },
  {
    "form": "TABLET",
    "brand": "CEFUZIME 500 MG TABLET",
    "route": "ORAL",
    "substance": "CEFUROXIME AXETIL"
  },
  {
    "form": "POWDER FOR INJECTION",
    "brand": "CEFUZIME 750 MG POWDER FOR INJECTION",
    "route": "IV/IM",
    "substance": "CEFUROXIME SODIUM"
  },
  {
    "form": "CAPSULE",
    "brand": "CEKEA 200 MG  CAPSULE",
    "route": "ORAL",
    "substance": "HYDROXUREA"
  },
  {
    "form": "CAPSULE",
    "brand": "CEKEA 500 MG  CAPSULE",
    "route": "ORAL",
    "substance": "HYDROXUREA"
  },
  {
    "form": "CAPSULE",
    "brand": "CELEBREX 100 MG CAPSULE",
    "route": "ORAL",
    "substance": "CELECOXIB"
  },
  {
    "form": "CAPSULE",
    "brand": "CELEBREX 200 MG CAPSULE",
    "route": "ORAL",
    "substance": "CELECOXIB"
  },
  {
    "form": "CAPSULE",
    "brand": "CELEBREX 400 MG CAPSULE",
    "route": "ORAL",
    "substance": "CELECOXIB"
  },
  {
    "form": "CAPSULE",
    "brand": "CELEMAC 200 MG CAPSULE",
    "route": "ORAL",
    "substance": "CELECOXIB"
  },
  {
    "form": "CAPSULE",
    "brand": "CELETOR 200 200 MG CAPSULE",
    "route": "ORAL",
    "substance": "CELECOXIB"
  },
  {
    "form": "TABLET",
    "brand": "CELEZON 15 MG TABLET",
    "route": "ORAL",
    "substance": "RUXOLITINIB PHOSPHATE"
  },
  {
    "form": "TABLET",
    "brand": "CELEZON 20 MG TABLET",
    "route": "ORAL",
    "substance": "RUXOLITINIB PHOSPHATE"
  },
  {
    "form": "TABLET",
    "brand": "CELEZON 5 MG TABLET",
    "route": "ORAL",
    "substance": "RUXOLITINIB PHOSPHATE"
  },
  {
    "form": "CAPSULE",
    "brand": "CELLCEPT 250 MG CAPSULE",
    "route": "ORAL",
    "substance": "MYCOPHENOLATE MOFETIL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "CELLCEPT 500 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "MYCOPHENOLATE MOFETIL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "CELSENTRI 150 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "MARAVIROC"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "CENORIL 10 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "PERINDOPRIL ARGININE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "CENORIL 5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "PERINDOPRIL ARGININE"
  },
  {
    "form": "POWDER FOR ORAL SUSPENSION",
    "brand": "CEPHADAR 125 MG/5ML POWDER FOR ORAL SUSPENSION",
    "route": "ORAL",
    "substance": "CEFALEXIN MONOHYDRATE"
  },
  {
    "form": "CAPSULE",
    "brand": "CEPHADAR 250 MG CAPSULE",
    "route": "ORAL",
    "substance": "CEFALEXIN MONOHYDRATE"
  },
  {
    "form": "ORAL SUSPENSION",
    "brand": "CEPHADAR FORTE 250 MG/5ML ORAL SUSPENSION",
    "route": "ORAL",
    "substance": "CEFALEXIN MONOHYDRATE"
  },
  {
    "form": "CAPSULE",
    "brand": "CEPHADAR FORTE 500 MG CAPSULE",
    "route": "ORAL",
    "substance": "CEFALEXIN MONOHYDRATE"
  },
  {
    "form": "CAPSULE",
    "brand": "CEPHALEX 500 MG CAPSULE",
    "route": "ORAL",
    "substance": "CEPHALEXIN MONOHYDRATE"
  },
  {
    "form": "POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "brand": "CEPROTIN 1000 IU POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "route": "IV",
    "substance": "HUMAN PROTEIN C"
  },
  {
    "form": "POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "brand": "CEPROTIN 500 IU POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "route": "IV",
    "substance": "HUMAN PROTEIN C"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "CERAZETTE 0.075 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "DESOGESTREL"
  },
  {
    "form": "POWDER FOR CONCENTRATE FOR SOLUTION FOR INFUSION",
    "brand": "CEREZYME 400 U POWDER FOR CONCENTRATE FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "IMIGLUCERASE"
  },
  {
    "form": "TABLET",
    "brand": "CERTICAN 0.25 MG TABLET",
    "route": "ORAL",
    "substance": "EVEROLIMUS"
  },
  {
    "form": "TABLET",
    "brand": "CERTICAN 0.5 MG TABLET",
    "route": "ORAL",
    "substance": "EVEROLIMUS"
  },
  {
    "form": "TABLET",
    "brand": "CERTICAN 0.75 MG TABLET",
    "route": "ORAL",
    "substance": "EVEROLIMUS"
  },
  {
    "form": "TABLET",
    "brand": "CERTICAN 1 MG TABLET",
    "route": "ORAL",
    "substance": "EVEROLIMUS"
  },
  {
    "form": "SUPPOSITORY",
    "brand": "CETAL 120 MG SUPPOSITORY",
    "route": "RECTAL",
    "substance": "PARACETAMOL"
  },
  {
    "form": "SOLUTION FOR INFUSION",
    "brand": "CETAMIN IV 1000 MG/100ML SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "PARACETAMOL"
  },
  {
    "form": "TABLET",
    "brand": "CETRALON 10 MG TABLET",
    "route": "ORAL",
    "substance": "CETIRIZINE HCL"
  },
  {
    "form": "SYRUP",
    "brand": "CETRALON 5 MG/5ML SYRUP",
    "route": "ORAL",
    "substance": "CETIRIZINE HCL"
  },
  {
    "form": "TABLET",
    "brand": "CETRILEV 5 5 MG TABLET",
    "route": "ORAL",
    "substance": "LEVOCETIRIZINE DIHYDROCHLORIDE"
  },
  {
    "form": "POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "brand": "CETROTIDE 0.25 MG POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "route": "SC",
    "substance": "CETRORELIX ACETATE"
  },
  {
    "form": "SYRUP",
    "brand": "CHLOROHISTOL 2 MG/5ML SYRUP",
    "route": "ORAL",
    "substance": "CHLORPHENIRAMINE MALEATE"
  },
  {
    "form": "TABLET",
    "brand": "CHLOROHISTOL 4 MG TABLET",
    "route": "ORAL",
    "substance": "CHLORPHENIRAMINE MALEATE"
  },
  {
    "form": "POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "brand": "CHORIOMON 5000 IU POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "route": "IM/SC",
    "substance": "CHORIONIC GONADOTROPIN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "CIALIS 20 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "TADALAFIL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "CIALIS 5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "TADALAFIL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "CIATUFF 5 5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "TADALAFIL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "CIBINQO 100 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ABROCITINIB"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "CIBINQO 200 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ABROCITINIB"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "CIBINQO 50 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ABROCITINIB"
  },
  {
    "form": "CREAM",
    "brand": "CIDOCOMB  2/0.1  % CREAM",
    "route": "TOPICAL",
    "substance": "FUSIDIC ACID + BETAMETHASONE VALERATE"
  },
  {
    "form": "CONCENTRATE FOR SOLUTION FOR INFUSION",
    "brand": "CIDOFOVIR TILLOMED 75 MG/ML CONCENTRATE FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "CIDOFOVIR DIHYDRATE"
  },
  {
    "form": "TABLET",
    "brand": "CIFLOX 250 MG TABLET",
    "route": "ORAL",
    "substance": "CIPROFLOXACIN"
  },
  {
    "form": "TABLET",
    "brand": "CIFLOX 500 MG TABLET",
    "route": "ORAL",
    "substance": "CIPROFLOXACIN"
  },
  {
    "form": "POWDER FOR SOLUTION FOR INJECTION",
    "brand": "CILANEM 500/500 MG POWDER FOR SOLUTION FOR INJECTION",
    "route": "IV",
    "substance": "CILASTATIN SODIUM + IMIPENEM"
  },
  {
    "form": "TABLET",
    "brand": "CIMIDONA FORTE 13 MG TABLET",
    "route": "ORAL",
    "substance": "BLACK COHOSH DRY EXTRACT"
  },
  {
    "form": "SOLUTION FOR INJECTION IN PRE-FILLED SYRINGE",
    "brand": "CIMZIA 200 MG/ML SOLUTION FOR INJECTION IN PRE-FILLED SYRINGE",
    "route": "SC",
    "substance": "CERTOLIZUMAB PEGOL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "CINFALETRO 2.5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "LETROZOLE"
  },
  {
    "form": "POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "brand": "CINRYZE 500 IU POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "route": "IV",
    "substance": "C1-ESTERASE INHIBITOR (HUMAN)"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "CIPRALEX 10 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ESCITALOPRAM"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "CIPRALEX 20 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ESCITALOPRAM"
  },
  {
    "form": "SOLUTION FOR INFUSION",
    "brand": "CIPROBAY 200 MG/100ML SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "CIPROFLOXACIN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "CIPROBAY 500 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "CIPROFLOXACIN"
  },
  {
    "form": "SOLUTION FOR INFUSION",
    "brand": "CIPROCARE 200 MG/100ML SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "CIPROFLOXACIN"
  },
  {
    "form": "EAR/EYE DROPS",
    "brand": "CIPROCIN 0.3 % EAR/EYE DROPS",
    "route": "OTIC/OPHTHALMIC",
    "substance": "CIPROFLOXACIN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "CIPROCIN 250 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "CIPROFLOXACIN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "CIPROCIN 500 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "CIPROFLOXACIN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "CIPRODAR 500 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "CIPROFLOXACIN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "CIPRODAR XL 1000 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "CIPROFLOXACIN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "CIPROGEN 500 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "CIPROFLOXACIN"
  },
  {
    "form": "SOLUTION FOR INFUSION",
    "brand": "CIPROLON 200 MG/100ML SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "CIPROFLOXACIN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "CIPROMAX 250 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "CIPROFLOXACIN HCL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "CIPROMAX 500 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "CIPROFLOXACIN HCL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "CIPROMAX 750 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "CIPROFLOXACIN HCL"
  },
  {
    "form": "TABLET",
    "brand": "CIPROPHARM 250 MG TABLET",
    "route": "ORAL",
    "substance": "CIPROFLOXACIN"
  },
  {
    "form": "TABLET",
    "brand": "CIPROPHARM 500 MG TABLET",
    "route": "ORAL",
    "substance": "CIPROFLOXACIN"
  },
  {
    "form": "SOLUTION FOR INFUSION",
    "brand": "CIPRO-SOL 200 MG/100ML SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "CIPROFLOXACIN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "CIPROXEN 250 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "CIPROFLOXACIN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "CIPROXEN 500 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "CIPROFLOXACIN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "CIPROXEN 750 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "CIPROFLOXACIN"
  },
  {
    "form": "SOLUTION FOR INJECTION/INFUSION",
    "brand": "CISATRACURIUM KALCEKS 2 MG/ML SOLUTION FOR INJECTION/INFUSION",
    "route": "IV",
    "substance": "CISATRACURIUM"
  },
  {
    "form": "SOLUTION FOR INJECTION/INFUSION",
    "brand": "CISATRAL 2 MG/ML SOLUTION FOR INJECTION/INFUSION",
    "route": "IV",
    "substance": "CISATRACURIUM"
  },
  {
    "form": "ORAL SOLUTION",
    "brand": "CITADONE 0.6 MG/5ML ORAL SOLUTION",
    "route": "ORAL",
    "substance": "BETAMETHASONE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "CITALOGEN 10 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "CITALOPRAM HYDROBROMIDE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "CITALOGEN 20 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "CITALOPRAM HYDROBROMIDE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "CITALOGEN 40 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "CITALOPRAM HYDROBROMIDE"
  },
  {
    "form": "SYRUP",
    "brand": "CITRIN 5 MG/5ML SYRUP",
    "route": "ORAL",
    "substance": "CETIRIZINE HCL"
  },
  {
    "form": "TABLET",
    "brand": "CLARA 10 MG TABLET",
    "route": "ORAL",
    "substance": "LORATADINE"
  },
  {
    "form": "SYRUP",
    "brand": "CLARA 5 MG/5ML SYRUP",
    "route": "ORAL",
    "substance": "LORATADINE"
  },
  {
    "form": "GARGLE/MOUTH WASH",
    "brand": "CLARADONE 1 % GARGLE/MOUTH WASH",
    "route": "TOPICAL",
    "substance": "POVIDONE IODINE"
  },
  {
    "form": "VAGINAL DOUCHE",
    "brand": "CLARADONE 10 % W/V VAGINAL DOUCHE",
    "route": "VAGINAL",
    "substance": "POVIDONE IODINE"
  },
  {
    "form": "CREAM",
    "brand": "CLARAZOLE 2 % CREAM",
    "route": "TOPICAL",
    "substance": "KETOCONAZOLE"
  },
  {
    "form": "SHAMPOO",
    "brand": "CLARAZOLE 2 % SHAMPOO",
    "route": "TOPICAL",
    "substance": "KETOCONAZOLE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "CLAREX 500 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "CLARITHROMYCIN"
  },
  {
    "form": "ORAL SUSPENSION",
    "brand": "CLARIDAR 125 MG/5ML ORAL SUSPENSION",
    "route": "ORAL",
    "substance": "CLARITHROMYCIN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "CLARIDAR 250 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "CLARITHROMYCIN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "CLARIDAR 500 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "CLARITHROMYCIN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "CLARIDAR XL 500 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "CLARITHROMYCIN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "CLARIMAC 500 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "CLARITHROMYCIN"
  },
  {
    "form": "PROLONGED RELEASE TABLET",
    "brand": "CLARINASE 120/5 MG PROLONGED RELEASE TABLET",
    "route": "ORAL",
    "substance": "PSEUDOEPHEDRINE SULFATE + LORATADINE"
  },
  {
    "form": "TABLET",
    "brand": "CLARITINE 10 MG TABLET",
    "route": "ORAL",
    "substance": "LORATADINE"
  },
  {
    "form": "SYRUP",
    "brand": "CLARITINE 5 MG/5ML SYRUP",
    "route": "ORAL",
    "substance": "LORATADINE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "CLARITT 250 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "CLARITHROMYCIN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "CLARITT 500 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "CLARITHROMYCIN"
  },
  {
    "form": "EXTENDED RELEASE TABLET",
    "brand": "CLARITT XL 500 MG EXTENDED RELEASE TABLET",
    "route": "ORAL",
    "substance": "CLARITHROMYCIN"
  },
  {
    "form": "TABLET",
    "brand": "CLARIVA 250 MG TABLET",
    "route": "ORAL",
    "substance": "CLARITHROMYCIN"
  },
  {
    "form": "TABLET",
    "brand": "CLARIVA 500 MG TABLET",
    "route": "ORAL",
    "substance": "CLARITHROMYCIN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "CLARIXIN 500 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "CLARITHROMYCIN"
  },
  {
    "form": "EYE DROPS",
    "brand": "CLASGEN 0.05 % EYE DROPS",
    "route": "OPHTHALMIC",
    "substance": "CYCLOSPORINE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "CLAVODAR 1 G FILM COATED TABLET",
    "route": "ORAL",
    "substance": "AMOXICILLIN + CLAVULANIC ACID"
  },
  {
    "form": "ORAL SUSPENSION",
    "brand": "CLAVODAR 400/57 MG/5ML ORAL SUSPENSION",
    "route": "ORAL",
    "substance": "AMOXICILLIN + CLAVULANIC ACID"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "CLAVODAR 625 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "AMOXICILLIN + CLAVULANIC ACID"
  },
  {
    "form": "POWDER FOR ORAL SUSPENSION",
    "brand": "CLAVODAR ES 642.9 MG/5ML POWDER FOR ORAL SUSPENSION",
    "route": "ORAL",
    "substance": "AMOXICILLIN + CLAVULANIC ACID"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "CLAVOMOX 1 G FILM COATED TABLET",
    "route": "ORAL",
    "substance": "AMOXICILLIN + CLAVULANIC ACID"
  },
  {
    "form": "POWDER FOR ORAL SUSPENSION",
    "brand": "CLAVOMOX 457 MG/5ML POWDER FOR ORAL SUSPENSION",
    "route": "ORAL",
    "substance": "AMOXICILLIN + CLAVULANIC ACID"
  },
  {
    "form": "POWDER FOR INJECTION",
    "brand": "CLAXY 1.2 G POWDER FOR INJECTION",
    "route": "IV",
    "substance": "AMOXICILLIN + CLAVULANIC ACID"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "CLEXANE 100 MG/ML SOLUTION FOR INJECTION",
    "route": "IV/SC",
    "substance": "ENOXAPARIN SODIUM"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "CLEXANE 20 MG/0.2ML SOLUTION FOR INJECTION",
    "route": "IV/SC",
    "substance": "ENOXAPARIN SODIUM"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "CLEXANE 40 MG/0.4ML SOLUTION FOR INJECTION",
    "route": "IV/SC",
    "substance": "ENOXAPARIN SODIUM"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "CLEXANE 60 MG/0.6ML SOLUTION FOR INJECTION",
    "route": "IV/SC",
    "substance": "ENOXAPARIN SODIUM"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "CLEXANE 80 MG/0.8ML SOLUTION FOR INJECTION",
    "route": "IV/SC",
    "substance": "ENOXAPARIN SODIUM"
  },
  {
    "form": "GEL",
    "brand": "CLINDACIN 1 % W/W GEL",
    "route": "TOPICAL",
    "substance": "CLINDAMYCIN PHOSPHATE"
  },
  {
    "form": "CAPSULE",
    "brand": "CLINDACIN 150 MG CAPSULE",
    "route": "ORAL",
    "substance": "CLINDAMYCIN"
  },
  {
    "form": "CAPSULE",
    "brand": "CLINDACIN 300 MG CAPSULE",
    "route": "ORAL",
    "substance": "CLINDAMYCIN HYDROCHLORIDE"
  },
  {
    "form": "CUTANEOUS SOLUTION",
    "brand": "CLINDACIN T 10 MG/ML CUTANEOUS SOLUTION",
    "route": "TOPICAL",
    "substance": "CLINDAMYCIN PHOSPHATE"
  },
  {
    "form": "CREAM",
    "brand": "CLOBESOL 0.05 % W/W CREAM",
    "route": "TOPICAL",
    "substance": "CLOBETASOL PROPIONATE"
  },
  {
    "form": "CREAM",
    "brand": "CLOBESON 0.05 % CREAM",
    "route": "TOPICAL",
    "substance": "CLOBETASONE BUTYRATE"
  },
  {
    "form": "CREAM",
    "brand": "CLODERM 0.05 % CREAM",
    "route": "TOPICAL",
    "substance": "CLOBETASOL PROPIONATE"
  },
  {
    "form": "OINTMENT",
    "brand": "CLODERM 0.05 % W/W OINTMENT",
    "route": "TOPICAL",
    "substance": "CLOBETASOL PROPIONATE"
  },
  {
    "form": "TABLET",
    "brand": "CLODREB 10 MG TABLET",
    "route": "ORAL",
    "substance": "CLADRIBINE"
  },
  {
    "form": "GEL",
    "brand": "CLOFAST 1 % GEL",
    "route": "TOPICAL",
    "substance": "DICLOFENAC DIETHYLAMINE"
  },
  {
    "form": "TABLET",
    "brand": "CLOFAST-P 50 MG TABLET",
    "route": "ORAL",
    "substance": "DICLOFENAC POTASSIUM"
  },
  {
    "form": "GEL",
    "brand": "CLOFEN 1 % W/W GEL",
    "route": "TOPICAL",
    "substance": "DICLOFENAC DIETHYLAMINE"
  },
  {
    "form": "SUPPOSITORY",
    "brand": "CLOFEN 100 MG SUPPOSITORY",
    "route": "RECTAL",
    "substance": "DICLOFENAC SODIUM"
  },
  {
    "form": "SUPPOSITORY",
    "brand": "CLOFEN 12.5 MG SUPPOSITORY",
    "route": "RECTAL",
    "substance": "DICLOFENAC SODIUM"
  },
  {
    "form": "SUPPOSITORY",
    "brand": "CLOFEN 25 MG SUPPOSITORY",
    "route": "RECTAL",
    "substance": "DICLOFENAC SODIUM"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "CLOFEN 75 MG/3ML SOLUTION FOR INJECTION",
    "route": "IM",
    "substance": "DICLOFENAC SODIUM"
  },
  {
    "form": "TABLET",
    "brand": "CLOFEN RETARD 100 MG TABLET",
    "route": "ORAL",
    "substance": "DICLOFENAC SODIUM"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "CLOGREL 75 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "CLOPIDOGREL HYDROGEN SULPHATE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "CLOPI-75  75 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "CLOPIDOGREL HYDROGEN SULPHATE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "CLOPIGEN 75 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "CLOPIDOGREL"
  },
  {
    "form": "ORAL SUSPENSION",
    "brand": "CLORACEF 125 MG/5ML ORAL SUSPENSION",
    "route": "ORAL",
    "substance": "CEFACLOR"
  },
  {
    "form": "CAPSULE",
    "brand": "CLORACEF 250 MG CAPSULE",
    "route": "ORAL",
    "substance": "CEFACLOR"
  },
  {
    "form": "ORAL SUSPENSION",
    "brand": "CLORACEF 375 MG/5ML ORAL SUSPENSION",
    "route": "ORAL",
    "substance": "CEFACLOR"
  },
  {
    "form": "CAPSULE",
    "brand": "CLORACEF 500 MG CAPSULE",
    "route": "ORAL",
    "substance": "CEFACLOR"
  },
  {
    "form": "ORAL SUSPENSION",
    "brand": "CLORACEF FORTE 250 MG/5ML ORAL SUSPENSION",
    "route": "ORAL",
    "substance": "CEFACLOR"
  },
  {
    "form": "GARGLE/MOUTH WASH",
    "brand": "CLORASEPT 0.2 %W/V GARGLE/MOUTH WASH",
    "route": "ORAL",
    "substance": "CHLORHEXIDINE GLUCONATE"
  },
  {
    "form": "VAGINAL TABLET",
    "brand": "CLOTRIM 100 MG VAGINAL TABLET",
    "route": "VAGINAL",
    "substance": "CLOTRIMAZOLE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "CLOTX 10 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "RIVAROXABAN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "CLOTX 20 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "RIVAROXABAN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "COAMOX-ACINO 1 G FILM COATED TABLET",
    "route": "ORAL",
    "substance": "AMOXICILLIN + CLAVULANIC ACID"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "CO-AMVASC 10/160 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "AMLODIPINE BESYLATE + VALSARTAN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "CO-AMVASC 10/320 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "AMLODIPINE BESYLATE + VALSARTAN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "CO-AMVASC 5/160 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "AMLODIPINE BESYLATE + VALSARTAN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "CO-AMVASC 5/320 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "AMLODIPINE BESYLATE + VALSARTAN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "CO-AMVASC HCT  10/160/25 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "AMLODIPINE BESYLATE +VALSARTAN+ HYDROCHLOROTHIAZIDE +"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "CO-AMVASC HCT  5/160/12.5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "AMLODIPINE BESYLATE +VALSARTAN+ HYDROCHLOROTHIAZIDE +"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "CO-AMVASC HCT  5/160/25 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "AMLODIPINE BESYLATE +VALSARTAN+ HYDROCHLOROTHIAZIDE +"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "CO-ANGINET 160/12.5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "VALSARTAN + HYDROCHLOROTHIAZIDE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "CO-ANGINET 160/25 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "VALSARTAN + HYDROCHLOROTHIAZIDE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "CO-ANGINET 80/12.5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "VALSARTAN + HYDROCHLOROTHIAZIDE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "COAPROVEL 150/12.5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "IRBESARTAN + HYDROCHLOROTHIAZIDE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "COAPROVEL 300/12.5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "IRBESARTAN + HYDROCHLOROTHIAZIDE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "COAPROVEL 300/25 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "IRBESARTAN + HYDROCHLOROTHIAZIDE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "COBAL 500 MCG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "MECOBALAMIN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "CO-DIOVAN 12.5/160 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "HYDROCHLOROTHIAZIDE + VALSARTAN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "CO-DIOVAN 12.5/80 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "HYDROCHLOROTHIAZIDE + VALSARTAN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "CO-DIOVAN 25/160 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "HYDROCHLOROTHIAZIDE + VALSARTAN"
  },
  {
    "form": "SYRUP",
    "brand": "COFSPAN 0.7 G/100ML SYRUP",
    "route": "ORAL",
    "substance": "IVY LEAF DRIED EXTRACT"
  },
  {
    "form": "POWDER FOR SOLUTION FOR INFUSION",
    "brand": "COLAT 500 MG POWDER FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "VANCOMYCIN HCL"
  },
  {
    "form": "TABLET",
    "brand": "COLDRID 500/2/5/15 & 500/4/10 MG TABLET",
    "route": "ORAL",
    "substance": "DAY TABLET: PARACETAMOL+CHLORPHENIRAMINE MALEATE +PHENYLEPHRINE HYDROCHLORIDE +CAFFEINE, \nNIGHT TABLET: PARACETAMOL+CHLORPHENIRAMINE MALEATE +PHENYLEPHRINE HYDROCHLORIDE"
  },
  {
    "form": "SYRUP",
    "brand": "COLDRIN 30/1.25 MG/5ML SYRUP",
    "route": "ORAL",
    "substance": "PSEUDOEPHEDRINE HCL + TRIPROLIDINE HCL"
  },
  {
    "form": "POWDER FOR SOLUTION FOR INJECTION/INFUSION",
    "brand": "COLISTIMETHATE SODIUM 1 MIU POWDER FOR SOLUTION FOR INJECTION/INFUSION",
    "route": "IV",
    "substance": "COLISTIMETHATE SODIUM"
  },
  {
    "form": "POWDER FOR SOLUTION FOR INJECTION/INFUSION",
    "brand": "COLISTIN JPI 1000000 IU POWDER FOR SOLUTION FOR INJECTION/INFUSION",
    "route": "IV",
    "substance": "COLISTIMETHATE SODIUM"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "COLMACYN 0.5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "COLCHICINE"
  },
  {
    "form": "TABLET",
    "brand": "COLOSPASMIN 100 MG TABLET",
    "route": "ORAL",
    "substance": "MEBEVERINE HCL"
  },
  {
    "form": "SUGAR COATED TABLET",
    "brand": "COLOSPASMIN FORTE 135 MG SUGAR COATED TABLET",
    "route": "ORAL",
    "substance": "MEBEVERINE HCL"
  },
  {
    "form": "CAPSULE",
    "brand": "COLPERMIN 187 MG CAPSULE",
    "route": "ORAL",
    "substance": "PEPPERMINT OIL"
  },
  {
    "form": "CONCENTRATE FOR SOLUTION FOR INFUSION",
    "brand": "COLUMVI 1 MG/ML CONCENTRATE FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "GLOFITAMAB"
  },
  {
    "form": "EYE DROPS",
    "brand": "COLYBRI 0.2 % W/V EYE DROPS",
    "route": "OPHTHALMIC",
    "substance": "BRIMONIDINE TARTRATE"
  },
  {
    "form": "INHALATION SOLUTION",
    "brand": "COMBIVENT UDV 2.5/0.5 MG INHALATION SOLUTION",
    "route": "INHALATION",
    "substance": "SALBUTAMOL + IPRATROPIUM BROMIDE"
  },
  {
    "form": "PRESSURISED INHALATION, SUSPENSION",
    "brand": "COMBIWAVE SF 125 125/25 MCG/ACTUATION PRESSURISED INHALATION, SUSPENSION",
    "route": "INHALATION",
    "substance": "FLUTICASONE PROPIONATE + SALMETEROL XINAFOATE"
  },
  {
    "form": "PRESSURISED INHALATION, SUSPENSION",
    "brand": "COMBIWAVE SF 250 250/25 MCG/ACTUATION PRESSURISED INHALATION, SUSPENSION",
    "route": "INHALATION",
    "substance": "FLUTICASONE PROPIONATE + SALMETEROL XINAFOATE"
  },
  {
    "form": "PRESSURISED INHALATION, SUSPENSION",
    "brand": "COMBIWAVE SF 50 50/25 MCG/ACTUATION PRESSURISED INHALATION, SUSPENSION",
    "route": "INHALATION",
    "substance": "FLUTICASONE PROPIONATE + SALMETEROL XINAFOATE"
  },
  {
    "form": "SOLUTION FOR INFUSION",
    "brand": "COMPOUND SODIUM LACTATE INFUSION   SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "SODIUM CHLORIDE 6G/L + POTASSIUM CHLORIDE 0.40G/L + CALCIUM CHLORIDE 2H2O 0.27G/L + SODIUM LACTATE 3.20G/L"
  },
  {
    "form": "SOLUTION FOR INFUSION",
    "brand": "COMPOUND SODIUM LACTATE INTRAVENOUS INFUSION - RL 0.32/0.6/0.040/0.027 G/100ML SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "SODIUM LACTATE + SODIUM CHLORIDE + POTASSIUM CHLORIDE + CALCIUM CHLORIDE DIHYDRATE"
  },
  {
    "form": "SOLUTION FOR INFUSION",
    "brand": "COMPOUND SODIUM LACTATE INTRAVENOUS INFUSION BP 3.15/6/0.27/0.40 G/L SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "SODIUM LACTATE + SODIUM CHLORIDE + CALCIUM CHLORIDE DIHYDRATE + POTASSIUM CHLORIDE"
  },
  {
    "form": "VAGINAL CREAM",
    "brand": "CONAZOL 2 % VAGINAL CREAM",
    "route": "VAGINAL",
    "substance": "MICONAZOLE NITRATE"
  },
  {
    "form": "TABLET",
    "brand": "CONCERTA 18 MG TABLET",
    "route": "ORAL",
    "substance": "METHYLPHENIDATE HCL"
  },
  {
    "form": "TABLET",
    "brand": "CONCERTA 36 MG TABLET",
    "route": "ORAL",
    "substance": "METHYLPHENIDATE HCL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "CONCOR 10 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "BISOPROLOL FUMARATE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "CONCOR 5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "BISOPROLOL FUMARATE"
  },
  {
    "form": "TABLET",
    "brand": "CONCOR AM 10/10 MG TABLET",
    "route": "ORAL",
    "substance": "BISOPROLOL FUMARATE + AMLODIPINE"
  },
  {
    "form": "TABLET",
    "brand": "CONCOR AM 5/10 MG TABLET",
    "route": "ORAL",
    "substance": "BISOPROLOL FUMARATE + AMLODIPINE"
  },
  {
    "form": "TABLET",
    "brand": "CONCOR AM 5/5 MG TABLET",
    "route": "ORAL",
    "substance": "BISOPROLOL FUMARATE + AMLODEPINE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "CONCOR COR 2.5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "BISOPROLOL FUMARATE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "CONESTAL 1 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "PRUCALOPRIDE SUCCINATE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "CONESTAL 2 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "PRUCALOPRIDE SUCCINATE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "CONSTIPRIDE 1 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "PRUCALOPRIDE SUCCINATE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "CONSTIPRIDE 2 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "PRUCALOPRIDE SUCCINATE"
  },
  {
    "form": "PROLONGED-RELEASE TABLET",
    "brand": "CONTRAVE 08/90 MG PROLONGED-RELEASE TABLET",
    "route": "ORAL",
    "substance": "NALTREXONE HCL + BUPROPION HCL"
  },
  {
    "form": "CAPSULE",
    "brand": "CONVENTIN  300 MG CAPSULE",
    "route": "ORAL",
    "substance": "GABAPENTIN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "CO-OLMEPRESS 20/12.5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "OLMESARTAN MEDOXOMIL + HYDROCHLOROTHIAZIDE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "CO-OLMEPRESS 40/12.5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "OLMESARTAN MEDOXOMIL + HYDROCHLOROTHIAZIDE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "CO-OLMEPRESS 40/25 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "OLMESARTAN MEDOXOMIL + HYDROCHLOROTHIAZIDE"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "CORDARONE 150 MG/3ML SOLUTION FOR INJECTION",
    "route": "IV",
    "substance": "AMIODARONE HCL"
  },
  {
    "form": "TABLET",
    "brand": "CORDARONE 200 MG TABLET",
    "route": "ORAL",
    "substance": "AMIODARONE HCL"
  },
  {
    "form": "HARD CAPSULE",
    "brand": "CORONOPINE 16/10 MG HARD CAPSULE",
    "route": "ORAL",
    "substance": "CANDESARTAN CILEXETIL + AMLODIPINE BESYLATE"
  },
  {
    "form": "HARD CAPSULE",
    "brand": "CORONOPINE 16/5 MG HARD CAPSULE",
    "route": "ORAL",
    "substance": "CANDESARTAN CILEXETIL + AMLODIPINE BESYLATE"
  },
  {
    "form": "HARD CAPSULE",
    "brand": "CORONOPINE 8/10 MG HARD CAPSULE",
    "route": "ORAL",
    "substance": "CANDESARTAN CILEXETIL + AMLODIPINE BESYLATE"
  },
  {
    "form": "HARD CAPSULE",
    "brand": "CORONOPINE 8/5 MG HARD CAPSULE",
    "route": "ORAL",
    "substance": "CANDESARTAN CILEXETIL + AMLODIPINE BESYLATE"
  },
  {
    "form": "CREAM",
    "brand": "CORTIDERM 1 % CREAM",
    "route": "TOPICAL",
    "substance": "HYDROCORTISONE"
  },
  {
    "form": "PROLONGED RELEASE TABLET",
    "brand": "CORTIMENT MMX 9 MG PROLONGED RELEASE TABLET",
    "route": "ORAL",
    "substance": "BUDESONIDE"
  },
  {
    "form": "METERED DOSE NASAL SPRAY",
    "brand": "CORTRIEF 64 MCG METERED DOSE NASAL SPRAY",
    "route": "NASAL",
    "substance": "BUDESONIDE"
  },
  {
    "form": "SOLUTION FOR INJECTION IN PRE-FILLED PEN",
    "brand": "COSENTYX 150 MG/ML SOLUTION FOR INJECTION IN PRE-FILLED PEN",
    "route": "SC",
    "substance": "SECUKINUMAB"
  },
  {
    "form": "SOLUTION FOR INJECTION IN PRE-FILLED SYRINGE",
    "brand": "COSENTYX 150 MG/ML SOLUTION FOR INJECTION IN PRE-FILLED SYRINGE",
    "route": "SC",
    "substance": "SECUKINUMAB"
  },
  {
    "form": "EYE DROPS",
    "brand": "COSOPT 2/0.5 % EYE DROPS",
    "route": "OPHTHALMIC",
    "substance": "DORZOLAMIDE HCL + TIMOLOL MALEATE"
  },
  {
    "form": "TABLET",
    "brand": "COSTI 10 MG TABLET",
    "route": "ORAL",
    "substance": "DOMPERIDONE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "COSYREL 5/10 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "BISOPROLOL FUMARATE + PERINDOPRIL ARGININE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "COSYREL 5/5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "BISOPROLOL FUMARATE + PERINDOPRIL ARGININE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "CO-TABUVAN 160/12.5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "VALSARTAN + HYDROCHLOROTHIAZIDE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "CO-TABUVAN 80/12.5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "VALSARTAN + HYDROCHLOROTHIAZIDE"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "COTRAX 100 MCG/ML SOLUTION FOR INJECTION",
    "route": "IV",
    "substance": "CARBETOCIN"
  },
  {
    "form": "TABLET",
    "brand": "COUFATEX 1 MG TABLET",
    "route": "ORAL",
    "substance": "WARFARIN SODIUM"
  },
  {
    "form": "TABLET",
    "brand": "COUFATEX 2 MG TABLET",
    "route": "ORAL",
    "substance": "WARFARIN SODIUM"
  },
  {
    "form": "TABLET",
    "brand": "COUFATEX 5 MG TABLET",
    "route": "ORAL",
    "substance": "WARFARIN SODIUM"
  },
  {
    "form": "TABLET",
    "brand": "COVERAM 10/10 MG TABLET",
    "route": "ORAL",
    "substance": "PERINDOPRIL ARGININE +AMLODIPINE BESYLATE"
  },
  {
    "form": "TABLET",
    "brand": "COVERAM 10/5 MG TABLET",
    "route": "ORAL",
    "substance": "PERINDOPRIL ARGININE +AMLODIPINE BESYLATE"
  },
  {
    "form": "TABLET",
    "brand": "COVERAM 5/10 MG TABLET",
    "route": "ORAL",
    "substance": "PERINDOPRIL ARGININE +AMLODIPINE BESYLATE"
  },
  {
    "form": "TABLET",
    "brand": "COVERAM 5/5 MG TABLET",
    "route": "ORAL",
    "substance": "PERINDOPRIL ARGININE +AMLODIPINE BESYLATE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "COVERSYL 10 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "PERINDOPRIL ARGININE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "COVERSYL 5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "PERINDOPRIL ARGININE"
  },
  {
    "form": "HARD CAPSULE",
    "brand": "COXIB-200 200 MG HARD CAPSULE",
    "route": "ORAL",
    "substance": "CELECOXIB"
  },
  {
    "form": "TABLET",
    "brand": "COXICAM 15 MG TABLET",
    "route": "ORAL",
    "substance": "MELOXICAM"
  },
  {
    "form": "TABLET",
    "brand": "COXICAM 7.5 MG TABLET",
    "route": "ORAL",
    "substance": "MELOXICAM"
  },
  {
    "form": "CAPSULE",
    "brand": "COXICEL 200 MG CAPSULE",
    "route": "ORAL",
    "substance": "CELECOXIB"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "COXIFLAM 120 MG  FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ETORICOXIB"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "COXIFLAM 90 MG  FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ETORICOXIB"
  },
  {
    "form": "TABLET",
    "brand": "COZAAR 50 MG TABLET",
    "route": "ORAL",
    "substance": "LOSARTAN POTASSIUM"
  },
  {
    "form": "CAPSULE",
    "brand": "CREON 10,000 150 MG CAPSULE",
    "route": "ORAL",
    "substance": "PANCREATIN"
  },
  {
    "form": "CAPSULE",
    "brand": "CREON 25000 300 MG CAPSULE",
    "route": "ORAL",
    "substance": "PANCREATIN"
  },
  {
    "form": "HARD CAPSULE",
    "brand": "CRESEMBA 100 MG HARD CAPSULE",
    "route": "ORAL",
    "substance": "ISAVUCONAZOLE"
  },
  {
    "form": "POWDER FOR CONCENTRATE FOR SOLUTION FOR INFUSION",
    "brand": "CRESEMBA 200 MG POWDER FOR CONCENTRATE FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "ISAVUCONAZOLE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "CRESTOR 10 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ROSUVASTATIN CALCIUM"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "CRESTOR 20 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ROSUVASTATIN CALCIUM"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "CRESTOR 40 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ROSUVASTATIN CALCIUM"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "CRESTOR 5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ROSUVASTATIN CALCIUM"
  },
  {
    "form": "VAGINAL GEL",
    "brand": "CRINONE 8 % VAGINAL GEL",
    "route": "VAGINAL",
    "substance": "PROGESTERONE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "CRISTARAM 10 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ROSUVASTATIN CALCIUM"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "CRISTARAM 20 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ROSUVASTATIN CALCIUM"
  },
  {
    "form": "EYE DROPS",
    "brand": "CROMA 40/0.5 MG/ML EYE DROPS",
    "route": "OPHTHALMIC",
    "substance": "SODIUM CROMOGLICATE + TETRAHYDROZOLINE HCL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "CRONOXAM 100 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "SITAGLIPTIN HYDROCHLORIDE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "CRONOXAM PLUS 50/1000 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "SITAGLIPTIN HYDROCHLORIDE + METFORMIN HYDROCHLORIDE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "CRONOXAM PLUS 50/850 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "SITAGLIPTIN HYDROCHLORIDE + METFORMIN HYDROCHLORIDE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "CRYPTARIO 100 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "PALBOCICLIB"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "CRYPTARIO 125 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "PALBOCICLIB"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "CRYPTARIO 75 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "PALBOCICLIB"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "CRYSVITA 10 MG/ML SOLUTION FOR INJECTION",
    "route": "SC",
    "substance": "BUROSUMAB"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "CRYSVITA 20 MG/ML SOLUTION FOR INJECTION",
    "route": "SC",
    "substance": "BUROSUMAB"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "CRYSVITA 30 MG/ML SOLUTION FOR INJECTION",
    "route": "SC",
    "substance": "BUROSUMAB"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "CUBEREC 160 160 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "VALSARTAN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "CUBEREC 320 320 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "VALSARTAN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "CUBEREC 80 80 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "VALSARTAN"
  },
  {
    "form": "POWDER FOR SOLUTION FOR INJECTION/INFUSION",
    "brand": "CUBICIN RF 500 MG POWDER FOR SOLUTION FOR INJECTION/INFUSION",
    "route": "IV",
    "substance": "DAPTOMYCIN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "CUPIDO 75 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "CLOPIDOGREL BISULFATE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "CURAM 1 G FILM COATED TABLET",
    "route": "ORAL",
    "substance": "AMOXICILLIN + CLAVULANIC ACID"
  },
  {
    "form": "POWDER FOR SOLUTION FOR INJECTION/INFUSION",
    "brand": "CURAM 1.2 G POWDER FOR SOLUTION FOR INJECTION/INFUSION",
    "route": "IV",
    "substance": "AMOXICILLIN + CLAVULANIC ACID"
  },
  {
    "form": "POWDER FOR ORAL SUSPENSION",
    "brand": "CURAM 457 MG/5ML POWDER FOR ORAL SUSPENSION",
    "route": "ORAL",
    "substance": "AMOXICILLIN + CLAVULANIC ACID"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "CURAM 625 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "AMOXICILLIN + CLAVULANIC ACID"
  },
  {
    "form": "TABLET",
    "brand": "CURCARD 1 MG TABLET",
    "route": "ORAL",
    "substance": "DOXAZOSIN"
  },
  {
    "form": "CAPSULE",
    "brand": "CUREAML 500 MG CAPSULE",
    "route": "ORAL",
    "substance": "HYDROXYCARBAMIDE"
  },
  {
    "form": "OINTMENT",
    "brand": "CUTIVATE 0.005 % W/W OINTMENT",
    "route": "TOPICAL",
    "substance": "FLUTICASONE PROPIONATE"
  },
  {
    "form": "CREAM",
    "brand": "CUTIVATE 0.05 % W/W CREAM",
    "route": "TOPICAL",
    "substance": "FLUTICASONE PROPIONATE"
  },
  {
    "form": "SOLUTION FOR SUBCUTANEOUS INJECTION",
    "brand": "CUVITRU 200 MG/ML  SOLUTION FOR SUBCUTANEOUS INJECTION",
    "route": "SC",
    "substance": "HUMAN NORMAL IMMUNOGLOBULIN"
  },
  {
    "form": "PESSARY",
    "brand": "CYCLOGEST 200 MG PESSARY",
    "route": "VAGINAL",
    "substance": "PROGESTERONE"
  },
  {
    "form": "PESSARY",
    "brand": "CYCLOGEST 400 MG PESSARY",
    "route": "VAGINAL",
    "substance": "PROGESTERONE"
  },
  {
    "form": "HARD GELATIN CAPSULE",
    "brand": "CYMBATEX  30 MG  HARD GELATIN CAPSULE",
    "route": "ORAL",
    "substance": "DULOXETINE"
  },
  {
    "form": "HARD GELATIN CAPSULE",
    "brand": "CYMBATEX  60 MG  HARD GELATIN CAPSULE",
    "route": "ORAL",
    "substance": "DULOXETINE"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "CYNOVIT 1000 MCG/ML  SOLUTION FOR INJECTION",
    "route": "IM",
    "substance": "CYANOCOBALAMIN"
  },
  {
    "form": "CONCENTRATE FOR SOLUTION FOR INFUSION",
    "brand": "CYRAMZA 100 MG/10ML CONCENTRATE FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "RAMUCIRUMAB"
  },
  {
    "form": "CONCENTRATE FOR SOLUTION FOR INFUSION",
    "brand": "CYRAMZA 500 MG/50ML CONCENTRATE FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "RAMUCIRUMAB"
  },
  {
    "form": "ORAL POWDER",
    "brand": "CYSTADANE 1 G ORAL POWDER",
    "route": "ORAL POWDER",
    "substance": "BETAINE ANHYDROUS"
  },
  {
    "form": "EYE DROPS",
    "brand": "CYSTADROPS 3.8 MG/ML EYE DROPS",
    "route": "OPHTHALMIC",
    "substance": "CYSTEAMINE"
  },
  {
    "form": "HARD CAPSULE",
    "brand": "CYSTAGON 150 MG HARD CAPSULE",
    "route": "ORAL",
    "substance": "CYSTEAMINE BITARTRATE"
  },
  {
    "form": "HARD CAPSULE",
    "brand": "CYSTAGON 50 MG HARD CAPSULE",
    "route": "ORAL",
    "substance": "CYSTEAMINE BITARTRATE"
  },
  {
    "form": "CUTANEOUS SOLUTION",
    "brand": "CYTEAL   CUTANEOUS SOLUTION",
    "route": "TOPICAL",
    "substance": "CHLORHEXIDINE DIGLUCONATE 0.50ML/100ML + CHLOROCRESOL 0.30G/100ML + HEXAMIDINE DI-ISETHIONATE 0.10G/100ML"
  },
  {
    "form": "SOFT GELATIN CAPSULE",
    "brand": "D3 MAX 10000 IU SOFT GELATIN CAPSULE",
    "route": "ORAL",
    "substance": "VITAMIN D"
  },
  {
    "form": "SOFT GELATIN CAPSULE",
    "brand": "D3 MAX 50000 IU SOFT GELATIN CAPSULE",
    "route": "ORAL",
    "substance": "VITAMIN D"
  },
  {
    "form": "CAPSULE",
    "brand": "DABITRIN 110 MG CAPSULE",
    "route": "ORAL",
    "substance": "DABIGATRAN ETEXILATE"
  },
  {
    "form": "CAPSULE",
    "brand": "DABITRIN 150 MG CAPSULE",
    "route": "ORAL",
    "substance": "DABIGATRAN ETEXILATE"
  },
  {
    "form": "CAPSULE",
    "brand": "DABITRIN 75 MG CAPSULE",
    "route": "ORAL",
    "substance": "DABIGATRAN ETEXILATE"
  },
  {
    "form": "FILM-COATED TABLET",
    "brand": "DAFASGLIT 10 MG FILM-COATED TABLET",
    "route": "ORAL",
    "substance": "DAPAGLIFLOZIN"
  },
  {
    "form": "FILM-COATED TABLET",
    "brand": "DAFASGLIT 5 MG FILM-COATED TABLET",
    "route": "ORAL",
    "substance": "DAPAGLIFLOZIN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "DAFLON 500 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "DIOSMIN + HESPERIDIN"
  },
  {
    "form": "GEL",
    "brand": "DAIVOBET 50/500 MCG/G GEL",
    "route": "TOPICAL",
    "substance": "CALCIPOTRIOL MONOHYDRATE + BETAMETHASONE DIPROPIONATE"
  },
  {
    "form": "OINTMENT",
    "brand": "DAIVOBET 500/50 MCG/G OINTMENT",
    "route": "TOPICAL",
    "substance": "BETAMETHASONE DIPROPIONATE + CALCIPOTRIOL"
  },
  {
    "form": "CREAM",
    "brand": "DAKTACORT 20/10 MG/G CREAM",
    "route": "TOPICAL",
    "substance": "MICONAZOLE NITRATE + HYDROCORTISONE ACETATE"
  },
  {
    "form": "ORAL GEL",
    "brand": "DAKTARIN 2 % ORAL GEL",
    "route": "ORAL",
    "substance": "MICONAZOLE"
  },
  {
    "form": "OVULES",
    "brand": "DALACIN 100 MG OVULES",
    "route": "VAGINAL",
    "substance": "CLINDAMYCIN PHOSPHATE"
  },
  {
    "form": "CAPSULE",
    "brand": "DALACIN-C 150 MG CAPSULE",
    "route": "ORAL",
    "substance": "CLINDAMYCIN"
  },
  {
    "form": "CAPSULE",
    "brand": "DALACIN-C 300 MG CAPSULE",
    "route": "ORAL",
    "substance": "CLINDAMYCIN"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "DALACIN-C 300 MG/2ML SOLUTION FOR INJECTION",
    "route": "IV/IM",
    "substance": "CLINDAMYCIN PHOSPHATE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "DALEUBIN 20 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "DASATINIB"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "DALEUBIN 50 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "DASATINIB"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "DALEUBIN 70 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "DASATINIB"
  },
  {
    "form": "TABLET",
    "brand": "DANAVIR 600 600 MG TABLET",
    "route": "ORAL",
    "substance": "DARUNAVIR AMORPHOUS"
  },
  {
    "form": "FILM-COATED TABLET",
    "brand": "DANDA 1 0 10 MG FILM-COATED TABLET",
    "route": "ORAL",
    "substance": "TADALAFIL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "DANDAFIVE 5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "TADALAFIL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "DANDASHA 20 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "TADALAFIL"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "DANSTRO 4 MG/2ML SOLUTION FOR INJECTION",
    "route": "IV/IM",
    "substance": "ONDANSETRON"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "DANSTRO 8 MG/4ML SOLUTION FOR INJECTION",
    "route": "IV/IM",
    "substance": "ONDANSETRON"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "DAPAGLIFLOZIN-EVAPHARMA 10 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "DAPAGLIFLOZIN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "DAPAGLIFLOZIN-EVAPHARMA 5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "DAPAGLIFLOZIN"
  },
  {
    "form": "TABLET",
    "brand": "DAPAMIX SR 1.5 MG TABLET",
    "route": "ORAL",
    "substance": "INDAPAMIDE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "DAPAZIN 10 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "DAPAGLIFLOZIN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "DAPAZIN 5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "DAPAGLIFLOZIN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "DAPO 60 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "DAPOXETINE HCL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "DAPOX 30 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "DAPOXETINE HCL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "DAPOX 60 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "DAPOXETINE HCL"
  },
  {
    "form": "POWDER FOR INJECTION",
    "brand": "DAPTOMRED 500 MG MG POWDER FOR INJECTION",
    "route": "IV",
    "substance": "DAPTOMYCIN"
  },
  {
    "form": "POWDER FOR INJECTION",
    "brand": "DAPTOMYCIN 500 MG POWDER FOR INJECTION",
    "route": "IV",
    "substance": "DAPTOMYCIN"
  },
  {
    "form": "TABLET",
    "brand": "DAROXIME 250 MG TABLET",
    "route": "ORAL",
    "substance": "CEFUROXIME AXETIL"
  },
  {
    "form": "TABLET",
    "brand": "DAROXIME 500 MG TABLET",
    "route": "ORAL",
    "substance": "CEFUROXIME AXETIL"
  },
  {
    "form": "CONCENTRATE FOR SOLUTION FOR INFUSION",
    "brand": "DARZALEX 100 MG/5ML CONCENTRATE FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "DARATUMUMAB"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "DARZALEX 1800 MG SOLUTION FOR INJECTION",
    "route": "SC",
    "substance": "DARATUMUMAB"
  },
  {
    "form": "CONCENTRATE FOR SOLUTION FOR INFUSION",
    "brand": "DARZALEX 400 MG/20ML CONCENTRATE FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "DARATUMUMAB"
  },
  {
    "form": "ORAL SOLUTION",
    "brand": "D-CURA 25000 IU ORAL SOLUTION",
    "route": "ORAL",
    "substance": "VITAMIN D"
  },
  {
    "form": "TABLET",
    "brand": "DECADRON  0.5 MG TABLET",
    "route": "ORAL",
    "substance": "DEXAMETHASONE"
  },
  {
    "form": "ELIXIR",
    "brand": "DECADRON 0.5 MG/5ML ELIXIR",
    "route": "ORAL",
    "substance": "DEXAMETHASONE"
  },
  {
    "form": "POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "brand": "DECAPEPTYL 0.1 MG POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "route": "SC",
    "substance": "TRIPTORELIN"
  },
  {
    "form": "POWDER AND SOLVENT FOR PROLONGED RELEASE SUSPENSION FOR INJECTION",
    "brand": "DECAPEPTYL SR 11.25 MG POWDER AND SOLVENT FOR PROLONGED RELEASE SUSPENSION FOR INJECTION",
    "route": "IM",
    "substance": "TRIPTORELIN"
  },
  {
    "form": "POWDER AND SOLVENT FOR PROLONGED RELEASE SUSPENSION FOR INJECTION",
    "brand": "DECAPEPTYL SR 3.75 MG POWDER AND SOLVENT FOR PROLONGED RELEASE SUSPENSION FOR INJECTION",
    "route": "IM",
    "substance": "TRIPTORELIN"
  },
  {
    "form": "METERED DOSE NASAL SPRAY",
    "brand": "DECOZAL  0.1 % METERED DOSE NASAL SPRAY",
    "route": "NASAL",
    "substance": "XYLOMETAZOLINE HCL"
  },
  {
    "form": "NASAL DROPS",
    "brand": "DECOZAL 0.05 % NASAL DROPS",
    "route": "NASAL",
    "substance": "XYLOMETAZOLINE HCL"
  },
  {
    "form": "NASAL DROPS",
    "brand": "DECOZAL 0.1 % NASAL DROPS",
    "route": "NASAL",
    "substance": "XYLOMETAZOLINE HCL"
  },
  {
    "form": "METERED DOSE NASAL SPRAY",
    "brand": "DECOZAL MENTHOL 0.1 % METERED DOSE NASAL SPRAY",
    "route": "NASAL",
    "substance": "XYLOMETAZOLINE HCL"
  },
  {
    "form": "GEL",
    "brand": "DEEP RELIEF 5/3 % W/W GEL",
    "route": "TOPICAL",
    "substance": "IBUPROFEN + LEVOMENTHOL"
  },
  {
    "form": "SYRUP",
    "brand": "DEFADOL 160 MG/5ML SYRUP",
    "route": "ORAL",
    "substance": "PARACETAMOL"
  },
  {
    "form": "SYRUP",
    "brand": "DEFONASE 5/60 MG/5ML SYRUP",
    "route": "ORAL",
    "substance": "LORATADINE + PSEUDOEPHEDRINE HCL"
  },
  {
    "form": "NASAL SPRAY",
    "brand": "DEFONEX 0.05 % NASAL SPRAY",
    "route": "NASAL",
    "substance": "MOMETASONE FUROATE"
  },
  {
    "form": "CREAM",
    "brand": "DEFORAX 5 % CREAM",
    "route": "TOPICAL",
    "substance": "ACYCLOVIR"
  },
  {
    "form": "CREAM",
    "brand": "DEFORAX 5 % W/W CREAM",
    "route": "TOPICAL",
    "substance": "ACYCLOVIR"
  },
  {
    "form": "OINTMENT",
    "brand": "DEFOSALIC 0.5/30 MG/G OINTMENT",
    "route": "TOPICAL",
    "substance": "BETAMETHASONE DIPROPIONATE + SALICYLIC ACID"
  },
  {
    "form": "ORAL EMULSION",
    "brand": "DEGAS 4 % ORAL EMULSION",
    "route": "ORAL",
    "substance": "SIMETHICONE"
  },
  {
    "form": "OINTMENT",
    "brand": "DELOR 0.05 % W/W OINTMENT",
    "route": "TOPICAL",
    "substance": "CLOBETASOL PROPIONATE"
  },
  {
    "form": "CREAM",
    "brand": "DELOR 0.5 % W/W CREAM",
    "route": "TOPICAL",
    "substance": "CLOBETASOL PROPIONATE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "DELSTRIGO 100/300/300 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "DORAVIRIN + LAMIVUDINE + TINOFOVIR"
  },
  {
    "form": "GASTRO RESISTANT TABLET",
    "brand": "DEPAKINE 200 MG GASTRO RESISTANT TABLET",
    "route": "ORAL",
    "substance": "SODIUM VALPROATE"
  },
  {
    "form": "ORAL SOLUTION",
    "brand": "DEPAKINE 200 MG/ML ORAL SOLUTION",
    "route": "ORAL",
    "substance": "SODIUM VALPROATE"
  },
  {
    "form": "GASTRO RESISTANT TABLET",
    "brand": "DEPAKINE 500 MG GASTRO RESISTANT TABLET",
    "route": "ORAL",
    "substance": "SODIUM VALPROATE"
  },
  {
    "form": "SYRUP",
    "brand": "DEPAKINE 57.64 MG/ML SYRUP",
    "route": "ORAL",
    "substance": "SODIUM VALPROATE"
  },
  {
    "form": "PROLONGED RELEASE SCORED FILM COATED TABLET",
    "brand": "DEPAKINE CHRONO 500 MG PROLONGED RELEASE SCORED FILM COATED TABLET",
    "route": "ORAL",
    "substance": "SODIUM VALPROATE + VALPROIC ACID"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "DEPLATT 75 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "CLOPIDOGREL BISULFATE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "DEPOJOY  30 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "DAPOXETINE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "DEPOJOY  60 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "DAPOXETINE"
  },
  {
    "form": "SUSPENSION FOR INJECTION",
    "brand": "DEPO-MEDROL 40 MG/ML SUSPENSION FOR INJECTION",
    "route": "VARIOUS",
    "substance": "METHYLPREDNISOLONE ACETATE"
  },
  {
    "form": "SUSPENSION FOR INJECTION",
    "brand": "DEPO-MEDROL 80 MG/2ML SUSPENSION FOR INJECTION",
    "route": "VARIOUS",
    "substance": "METHYLPREDNISOLONE ACETATE"
  },
  {
    "form": "GEL",
    "brand": "DERIVA AQUEOUS GEL 0.1 % GEL",
    "route": "TOPICAL",
    "substance": "ADAPALENE"
  },
  {
    "form": "TOPICAL SOLUTION",
    "brand": "DERMA-T 1 %W/V TOPICAL SOLUTION",
    "route": "TOPICAL",
    "substance": "CLINDAMYCIN PHOSPHATE"
  },
  {
    "form": "SKIN CREAM",
    "brand": "DERMOFUCIN 2 % SKIN CREAM",
    "route": "TOPICAL",
    "substance": "FUSIDIC ACID"
  },
  {
    "form": "SKIN OINTMENT",
    "brand": "DERMOFUCIN 2 % SKIN OINTMENT",
    "route": "TOPICAL",
    "substance": "SODIUM FUSIDATE"
  },
  {
    "form": "AEROSOL POWDER",
    "brand": "DERMOTRACIN 165000/12500 IU AEROSOL POWDER",
    "route": "TOPICAL",
    "substance": "NEOMYCIN SULFATE + BACITRACIN"
  },
  {
    "form": "CREAM",
    "brand": "DERMOVATE 0.05 % W/W CREAM",
    "route": "TOPICAL",
    "substance": "CLOBETASOL PROPIONATE"
  },
  {
    "form": "OINTMENT",
    "brand": "DERMOVATE 0.05 % W/W OINTMENT",
    "route": "TOPICAL",
    "substance": "CLOBETASOL PROPIONATE"
  },
  {
    "form": "CUTANEOUS SOLUTION",
    "brand": "DERMOVATE SCALP APPLICATION 0.05 % W/W CUTANEOUS SOLUTION",
    "route": "TOPICAL",
    "substance": "CLOBETASOL PROPIONATE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "DESCOVY 200/10 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "EMTRICITABINE + TENOFOVIR ALAFENAMIDE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "DESCOVY 200/25 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "EMTRICITABINE + TENOFOVIR ALAFENAMIDE"
  },
  {
    "form": "POWDER FOR SOLUTION FOR INJECTION",
    "brand": "DESFERAL 500 MG POWDER FOR SOLUTION FOR INJECTION",
    "route": "IV/IM/SC",
    "substance": "DEFEROXAMINE MESYLATE"
  },
  {
    "form": "ORAL SOLUTION",
    "brand": "DESLIN  0.5 MG/ML ORAL SOLUTION",
    "route": "ORAL",
    "substance": "DESLORATADINE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "DESLIN  5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "DESLORATADINE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "DESLOR 5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "DESLORATADINE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "DESOGEST  0.075 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "DESOGESTREL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "DETRUSITOL 1 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "TOLTERODINE TARTRATE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "DETRUSITOL 2 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "TOLTERODINE TARTRATE"
  },
  {
    "form": "PROLONGED RELEASE TABLET",
    "brand": "DETRUSITOL RETARD 2 MG PROLONGED RELEASE TABLET",
    "route": "ORAL",
    "substance": "TOLTERODINE TARTRATE"
  },
  {
    "form": "PROLONGED RELEASE CAPSULE",
    "brand": "DETRUSITOL RETARD 4 MG PROLONGED RELEASE CAPSULE",
    "route": "ORAL",
    "substance": "TOLTERODINE TARTRATE"
  },
  {
    "form": "EAR DROPS",
    "brand": "DEWAX 0.5 % EAR DROPS",
    "route": "OTIC",
    "substance": "DOCUSATE SODIUM"
  },
  {
    "form": "OPHTHALMIC SUSPENSION",
    "brand": "DEXAFLOX  3/1 MG/ML OPHTHALMIC SUSPENSION",
    "route": "OPHTHALMIC",
    "substance": "OFLOXACIN + DEXAMETHASONE"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "DEXAMETHASONE MUP  8 MG/2ML SOLUTION FOR INJECTION",
    "route": "IV/IM",
    "substance": "DEXAMETHASONE SODIUM PHOSPHATE"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "DEXAMETHASONE SODIUM PHOSPHATE 8 MG/2ML SOLUTION FOR INJECTION",
    "route": "IV/IM",
    "substance": "DEXAMETHASONE PHOSPHATE (AS DISODIUM SALT)"
  },
  {
    "form": "CREAM",
    "brand": "DEXANOL 5 % CREAM",
    "route": "TOPICAL",
    "substance": "DEXPANTHENOL"
  },
  {
    "form": "EAR/EYE DROPS",
    "brand": "DEXATROL   EAR/EYE DROPS",
    "route": "OTIC/OPHTHALMIC",
    "substance": "DEXAMETHASONE 1MG/ML + NEOMYCIN SULFATE 3.5MG/ML + POLYMYXIN B SULFATE 6000IU/ML"
  },
  {
    "form": "MODIFIED RELEASE HARD CAPSULE",
    "brand": "DEXILANT 30 MG MODIFIED RELEASE HARD CAPSULE",
    "route": "ORAL",
    "substance": "DEXLANSOPRAZOLE"
  },
  {
    "form": "MODIFIED RELEASE HARD CAPSULE",
    "brand": "DEXILANT 60 MG MODIFIED RELEASE HARD CAPSULE",
    "route": "ORAL",
    "substance": "DEXLANSOPRAZOLE"
  },
  {
    "form": "CONCENTRATE FOR SOLUTION FOR INFUSION",
    "brand": "DEXMEDETOMIDINE EVER PHARMA 100 MCG/ML CONCENTRATE FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "DEXMEDETOMIDINE HCL"
  },
  {
    "form": "CONCENTRATE FOR SOLUTION FOR INFUSION",
    "brand": "DEXMEDETOMIDINE KALCEKS 100 MCG/ML CONCENTRATE FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "DEXMEDETOMIDINE HCL"
  },
  {
    "form": "SOLUTION FOR INFUSION",
    "brand": "DEXRTOSE 40 % W/V SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "DEXTROSE MONOHYDRATE"
  },
  {
    "form": "SYRUP",
    "brand": "DEXTROKUF 15 MG/5ML SYRUP",
    "route": "ORAL",
    "substance": "DEXTROMETHORPHAN HYDROBROMIDE"
  },
  {
    "form": "SOLUTION FOR INFUSION",
    "brand": "DEXTROSE  20 % W/V SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "DEXTROSE MONOHYDRATE"
  },
  {
    "form": "SOLUTION FOR INFUSION",
    "brand": "DEXTROSE 10% 10 % SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "DEXTROSE"
  },
  {
    "form": "SOLUTION FOR INFUSION",
    "brand": "DEXTROSE 10% W/V 10 % W/V SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "DEXTROSE MONOHYDRATE"
  },
  {
    "form": "SOLUTION FOR INFUSION",
    "brand": "DEXTROSE 4.3% IN 0.18% SODIUM CHLORIDE INFUSION 4.3/0.18 % W/V SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "DEXTROSE + SODIUM CHLORIDE"
  },
  {
    "form": "SOLUTION FOR INFUSION",
    "brand": "DEXTROSE 5% & SODIUM CHLORIDE 0.2% IV INFUSION IN VIAFLEX 5/0.2 % SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "DEXTROSE + SODIUM CHLORIDE"
  },
  {
    "form": "SOLUTION FOR INFUSION",
    "brand": "DEXTROSE 5% & SODIUM CHLORIDE 0.45% IV SOLUTION IN VIAFLEX 5/0.45 W/V% SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "DEXTROSE + SODIUM CHLORIDE"
  },
  {
    "form": "SOLUTION FOR INFUSION",
    "brand": "DEXTROSE 5% AND SODIUM CHLORIDE 0.2% 5/0.2 % SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "DEXTROSE + SODIUM CHLORIDE"
  },
  {
    "form": "SOLUTION FOR INFUSION",
    "brand": "DEXTROSE 5% AND SODIUM CHLORIDE 0.9% 5/0.9 % SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "DEXTROSE + SODIUM CHLORIDE"
  },
  {
    "form": "SOLUTION FOR INTRAVENOUS INFUSION",
    "brand": "DEXTROSE 5% IN VIAFLEX 5 % W/V  SOLUTION FOR INTRAVENOUS INFUSION",
    "route": "IV",
    "substance": "DEXTROSE ANHYDROUS"
  },
  {
    "form": "SOLUTION FOR INTRAVENOUS INFUSION",
    "brand": "DEXTROSE 5% IN VIAFLEX 5 % W/V SOLUTION FOR INTRAVENOUS INFUSION",
    "route": "IV",
    "substance": "DEXTROSE ANHYDROUS"
  },
  {
    "form": "SOLUTION FOR INFUSION",
    "brand": "DEXTROSE 5% W/V 5 % W/V SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "DEXTROSE MONOHYDRATE"
  },
  {
    "form": "SOLUTION FOR INFUSION",
    "brand": "DEXTROSE 5% W/V IV INFUSION 5 % W/V SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "DEXTROSE MONOHYDRATE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "DEZEROGA 10 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "DAPAGLIFLOZIN"
  },
  {
    "form": "TABLET",
    "brand": "DFLOZIN 10 M  10/500 MG TABLET",
    "route": "ORAL",
    "substance": "DAPAGLIFLOZIN AND METFORMIN HCL"
  },
  {
    "form": "TABLET",
    "brand": "DFLOZIN 10 M PLUS 10/1000 MG TABLET",
    "route": "ORAL",
    "substance": "DAPAGLIFLOZIN AND METFORMIN HCL"
  },
  {
    "form": "TABLET",
    "brand": "DFLOZIN 5 M 5/500 MG TABLET",
    "route": "ORAL",
    "substance": "DAPAGLIFLOZIN AND METFORMIN HCL"
  },
  {
    "form": "TABLET",
    "brand": "DFLOZIN 5 M PLUS 5/1000 MG TABLET",
    "route": "ORAL",
    "substance": "DAPAGLIFLOZIN AND METFORMIN HCL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "DFLOZIN-10 10 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "DAPAGLIFLOZIN"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "D-GAM 1500 IU SOLUTION FOR INJECTION",
    "route": "IM",
    "substance": "ANTI-D IMMUNOGLOBULIN"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "D-GAM 500 IU SOLUTION FOR INJECTION",
    "route": "IM",
    "substance": "ANTI-D IMMUNOGLOBULIN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "DIABETEN 5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "LINAGLIPTIN"
  },
  {
    "form": "FILM-COATED TABLET",
    "brand": "DIABETEN M  2.5/1000 MG FILM-COATED TABLET",
    "route": "ORAL",
    "substance": "LINAGLIPTIN + METFORMIN"
  },
  {
    "form": "FILM-COATED TABLET",
    "brand": "DIABETEN M  2.5/850 MG FILM-COATED TABLET",
    "route": "ORAL",
    "substance": "LINAGLIPTIN + METFORMIN"
  },
  {
    "form": "HARD CAPSULE",
    "brand": "DIACEREIN 50 MG HARD CAPSULE",
    "route": "ORAL",
    "substance": "DIACEREIN"
  },
  {
    "form": "TABLET",
    "brand": "DIALON 1000 MG TABLET",
    "route": "ORAL",
    "substance": "METFORMIN HCL"
  },
  {
    "form": "TABLET",
    "brand": "DIALON 500 MG TABLET",
    "route": "ORAL",
    "substance": "METFORMIN HCL"
  },
  {
    "form": "PROLONGED RELEASE TABLET",
    "brand": "DIALON XR 1000 MG PROLONGED RELEASE TABLET",
    "route": "ORAL",
    "substance": "METFORMIN HCL"
  },
  {
    "form": "PROLONGED RELEASE TABLET",
    "brand": "DIALON XR 500 MG PROLONGED RELEASE TABLET",
    "route": "ORAL",
    "substance": "METFORMIN HCL"
  },
  {
    "form": "PROLONGED RELEASE TABLET",
    "brand": "DIALON XR 750 MG PROLONGED RELEASE TABLET",
    "route": "ORAL",
    "substance": "METFORMIN HCL"
  },
  {
    "form": "TABLET",
    "brand": "DIAMERIL 1 MG TABLET",
    "route": "ORAL",
    "substance": "GLIMEPIRIDE"
  },
  {
    "form": "TABLET",
    "brand": "DIAMERIL 2 MG TABLET",
    "route": "ORAL",
    "substance": "GLIMEPIRIDE"
  },
  {
    "form": "TABLET",
    "brand": "DIAMERIL 3 MG TABLET",
    "route": "ORAL",
    "substance": "GLIMEPIRIDE"
  },
  {
    "form": "TABLET",
    "brand": "DIAMERIL 4 MG TABLET",
    "route": "ORAL",
    "substance": "GLIMEPIRIDE"
  },
  {
    "form": "MODIFIED RELEASE TABLET",
    "brand": "DIAMICRON MR 60 MG MODIFIED RELEASE TABLET",
    "route": "ORAL",
    "substance": "GLICLAZIDE"
  },
  {
    "form": "COATED TABLET",
    "brand": "DIANE-35 2/0.035 MG COATED TABLET",
    "route": "ORAL",
    "substance": "CYPROTERONE ACETATE + ETHINYLESTRADIOL"
  },
  {
    "form": "SOLUTION FOR PERITONEAL DIALYSIS",
    "brand": "DIANEAL PD4 GLUCOSE 1.36% PERITONIAL DIALYSIS 1.36 % W/V SOLUTION FOR PERITONEAL DIALYSIS",
    "route": "INTRAPERITONIAL",
    "substance": "GLUCOSE MONOHYDRATE + SODIUM CHLORIDE + SODIUM LACTATE + MAGNESIUM CHLORIDE HEXAHYDRATE + CALCIUM CHLORIDE DIHYDRATE"
  },
  {
    "form": "SOLUTION FOR PERITONEAL DIALYSIS",
    "brand": "DIANEAL PD4 GLUCOSE 2.27 % SOLU. FOR PERITONIAL DIALYSIS 2.27 % W/V SOLUTION FOR PERITONEAL DIALYSIS",
    "route": "INTRAPERITONIAL",
    "substance": "GLUCOSE MONOHYDRATE + SODIUM CHLORIDE + SODIUM LACTATE + MAGNESIUM CHLORIDE HEXAHYDRATE + CALCIUM CHLORIDE DIHYDRATE"
  },
  {
    "form": "SOLUTION FOR PERITONEAL DIALYSIS",
    "brand": "DIANEAL PD4 GLUCOSE 3.86% SOLU. FOR PERITONIAL DIALYSIS 3.86 % W/V SOLUTION FOR PERITONEAL DIALYSIS",
    "route": "INTRAPERITONIAL",
    "substance": "GLUCOSE MONOHYDRATE + SODIUM CHLORIDE + SODIUM LACTATE + MAGNESIUM CHLORIDE HEXAHYDRATE + CALCIUM CHLORIDE DIHYDRATE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "DIAPAGLIF 10 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "DAPAGLIFLOZIN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "DIAPAGLIF 5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "DAPAGLIFLOZIN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "DIAPHAGE 1 G FILM COATED TABLET",
    "route": "ORAL",
    "substance": "METFORMIN HCL"
  },
  {
    "form": "TABLET",
    "brand": "DIAPRIDE 2 MG TABLET",
    "route": "ORAL",
    "substance": "GLIMEPIRIDE"
  },
  {
    "form": "TABLET",
    "brand": "DIAPRIDE 3 MG TABLET",
    "route": "ORAL",
    "substance": "GLIMEPIRIDE"
  },
  {
    "form": "TABLET",
    "brand": "DIAPRIDE 4 MG TABLET",
    "route": "ORAL",
    "substance": "GLIMEPIRIDE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "DICETEL 100 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "PINAVERIUM BROMIDE"
  },
  {
    "form": "PROLONGED RELEASE TABLET",
    "brand": "DICLO 150 ID 150 MG PROLONGED RELEASE TABLET",
    "route": "ORAL",
    "substance": "DICLOFENAC SODIUM"
  },
  {
    "form": "PROLONGED RELEASE TABLET",
    "brand": "DICLO 75 ID 75 MG PROLONGED RELEASE TABLET",
    "route": "ORAL",
    "substance": "DICLOFENAC SODIUM"
  },
  {
    "form": "CREMOGEL",
    "brand": "DICLOFEN 1.16 % W/W CREMOGEL",
    "route": "TOPICAL",
    "substance": "DICLOFENAC DIETHYLAMINE"
  },
  {
    "form": "TABLET",
    "brand": "DICLOFEN 50 MG TABLET",
    "route": "ORAL",
    "substance": "DICLOFENAC SODIUM"
  },
  {
    "form": "TABLET",
    "brand": "DICLOFEN RETARD 100 MG TABLET",
    "route": "ORAL",
    "substance": "DICLOFENAC SODIUM"
  },
  {
    "form": "GEL",
    "brand": "DICLOGESIC 1 % GEL",
    "route": "TOPICAL",
    "substance": "DICLOFENAC SODIUM"
  },
  {
    "form": "SUPPOSITORY",
    "brand": "DICLOGESIC 100 MG SUPPOSITORY",
    "route": "RECTAL",
    "substance": "DICLOFENAC SODIUM"
  },
  {
    "form": "SUPPOSITORY",
    "brand": "DICLOGESIC 12.5 MG SUPPOSITORY",
    "route": "RECTAL",
    "substance": "DICLOFENAC SODIUM"
  },
  {
    "form": "EYE DROPS",
    "brand": "DICLOGESIC 5 MG/5ML EYE DROPS",
    "route": "OPHTHALMIC",
    "substance": "DICLOFENAC SODIUM"
  },
  {
    "form": "ENTERIC COATED TABLET",
    "brand": "DICLOGESIC 50 MG ENTERIC COATED TABLET",
    "route": "ORAL",
    "substance": "DICLOFENAC SODIUM"
  },
  {
    "form": "SUPPOSITORY",
    "brand": "DICLOGESIC 50 MG SUPPOSITORY",
    "route": "RECTAL",
    "substance": "DICLOFENAC SODIUM"
  },
  {
    "form": "CAPSULE",
    "brand": "DICLOGESIC RETARD 100 MG CAPSULE",
    "route": "ORAL",
    "substance": "DICLOFENAC SODIUM"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "DICLOGESIC RETARD 100 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "DICLOFENAC SODIUM"
  },
  {
    "form": "EMULGEL",
    "brand": "DICLOMAX 1 % EMULGEL",
    "route": "TOPICAL",
    "substance": "DICLOFENAC DIETHYLAMINE"
  },
  {
    "form": "EMULGEL",
    "brand": "DICLONA 1 % EMULGEL",
    "route": "TOPICAL",
    "substance": "DICLOFENAC DIETHYLAMINE"
  },
  {
    "form": "SUPPOSITORY",
    "brand": "DICLONA 100 MG SUPPOSITORY",
    "route": "RECTAL",
    "substance": "DICLOFENAC SODIUM"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "DICLOPID 50 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "DICLOFENAC POTASSIUM"
  },
  {
    "form": "CAPSULE",
    "brand": "DICYNONE  500 MG CAPSULE",
    "route": "ORAL",
    "substance": "ETAMSYLATE"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "DICYNONE 250 MG/2ML SOLUTION FOR INJECTION",
    "route": "IV/IM",
    "substance": "ETAMSYLATE"
  },
  {
    "form": "TABLET",
    "brand": "DIENOSIS 2 MG TABLET",
    "route": "ORAL",
    "substance": "DIENOGEST"
  },
  {
    "form": "GEL",
    "brand": "DIFFERIN 0.1 % GEL",
    "route": "TOPICAL",
    "substance": "ADAPALENE"
  },
  {
    "form": "CAPSULE",
    "brand": "DIFLUCAN 150 MG CAPSULE",
    "route": "ORAL",
    "substance": "FLUCONAZOLE"
  },
  {
    "form": "SOLUTION FOR INFUSION",
    "brand": "DIFLUCAN 2 MG/ML SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "FLUCONAZOLE"
  },
  {
    "form": "CAPSULE",
    "brand": "DIFLUCAN 50 MG CAPSULE",
    "route": "ORAL",
    "substance": "FLUCONAZOLE"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "DIGULFAN 75 MG/3ML SOLUTION FOR INJECTION",
    "route": "IV/IM",
    "substance": "DICLOFENAC SODIUM"
  },
  {
    "form": "SYRUP",
    "brand": "DILANYL 1.5 MG/5ML SYRUP",
    "route": "ORAL",
    "substance": "TERBUTALINE SULFATE"
  },
  {
    "form": "TABLET",
    "brand": "DILATREND 25 MG TABLET",
    "route": "ORAL",
    "substance": "CARVEDILOL"
  },
  {
    "form": "TABLET",
    "brand": "DILATREND 6.25 MG TABLET",
    "route": "ORAL",
    "substance": "CARVEDILOL"
  },
  {
    "form": "SYRUP",
    "brand": "DILORA 2.5 MG/5ML SYRUP",
    "route": "ORAL",
    "substance": "DESLORATADINE"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "DILUTE ADRENALINE (EPINEPHRINE) INJECTION 0.018 % W/V SOLUTION FOR INJECTION",
    "route": "IV",
    "substance": "ADRENALINE ACID TARTRATE"
  },
  {
    "form": "DELAYED RELEASE CAPSULE",
    "brand": "DIMAF 120 120 MG DELAYED RELEASE CAPSULE",
    "route": "ORAL",
    "substance": "DIMETHYL FUMARATE"
  },
  {
    "form": "DELAYED RELEASE CAPSULE",
    "brand": "DIMAF 240 240 MG DELAYED RELEASE CAPSULE",
    "route": "ORAL",
    "substance": "DIMETHYL FUMARATE"
  },
  {
    "form": "TABLET",
    "brand": "DIMET 500 MG TABLET",
    "route": "ORAL",
    "substance": "METFORMIN HCL"
  },
  {
    "form": "TABLET",
    "brand": "DIMET 850 MG TABLET",
    "route": "ORAL",
    "substance": "METFORMIN HCL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "DIMET-G 2/500 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "GLIMEPRIDE + METFORMIN"
  },
  {
    "form": "DELAYED RELEASE CAPSULE",
    "brand": "DIMETHYL FUMARATE KOANAA  120 MG DELAYED RELEASE CAPSULE",
    "route": "ORAL",
    "substance": "DIMETHYL FUMARATE"
  },
  {
    "form": "DELAYED RELEASE CAPSULE",
    "brand": "DIMETHYL FUMARATE KOANAA  240 MG DELAYED RELEASE CAPSULE",
    "route": "ORAL",
    "substance": "DIMETHYL FUMARATE"
  },
  {
    "form": "EXTENDED RELEASE TABLET",
    "brand": "DIMET-XR 750 MG EXTENDED RELEASE TABLET",
    "route": "ORAL",
    "substance": "METFORMIN HCL"
  },
  {
    "form": "TABLET",
    "brand": "DIOCLAV 1 G TABLET",
    "route": "ORAL",
    "substance": "AMOXICILLIN + CLAVULANIC ACID"
  },
  {
    "form": "TABLET",
    "brand": "DIOCLAV 625 MG TABLET",
    "route": "ORAL",
    "substance": "AMOXICILLIN + CLAVULANIC ACID"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "DIOSTAR 160 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "VALSARTAN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "DIOSTAR 80 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "VALSARTAN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "DIOVAN 160 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "VALSARTAN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "DIOVAN 80 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "VALSARTAN"
  },
  {
    "form": "SUGAR COATED TABLET",
    "brand": "DIOVEN 500 MG SUGAR COATED TABLET",
    "route": "ORAL",
    "substance": "DIOSMIN"
  },
  {
    "form": "SUSPENSION FOR INJECTION",
    "brand": "DIPHTHERIA AND TETANUS VACCINE ADSORBED (PEDIATRIC)   SUSPENSION FOR INJECTION",
    "route": "IM",
    "substance": "PURIFIED DIPHTHERIA TOXOID ≤ 25LF(≥ 30IU) + PURIFIED TETANUS TOXOID ≥ 5LF (≥ 40IU)"
  },
  {
    "form": "SUSPENSION FOR INJECTION",
    "brand": "DIPHTHERIA AND TETANUS VACCINE ADSORBED FOR ADULTS AND ADOLESCENTS   SUSPENSION FOR INJECTION",
    "route": "IM",
    "substance": "PURIFIED DIPHTHERIA TOXOID ≤ 5LF (≥ 2IU) + PURIFIED TETANUS TOXOID ≥ 5LF (≥ 40IU)"
  },
  {
    "form": "SUSPENSION FOR INJECTION",
    "brand": "DIPHTHERIA, TETANUS, PERTUSSIS, HEPATITIS B AND HAEMOPHILUS INFLUEMZAE TYPE B CONJUGATE VACCINE ADSORBED   SUSPENSION FOR INJECTION",
    "route": "IM",
    "substance": "DIPHTHERIA TOXOID ≤25 LF (≥ 30IU) + HBS AG (RDNA) ≥10MCG + TETANUS TOXOID ≥2.5LF (≥40IU) + B. PERTUSSIS (WHOLE CELL) ≤ 16 OU (≥4IU) + PURIFIED CAPSULAR HIB POLYSACCHARIDE (PRP) CONJUGATED TO TETANUS TOXOID (CARRIER PROTEIN) 10MCG"
  },
  {
    "form": "EMULSION FOR INJECTION/INFUSION",
    "brand": "DIPRIVAN 1 % EMULSION FOR INJECTION/INFUSION",
    "route": "IV",
    "substance": "PROPOFOL"
  },
  {
    "form": "SUSPENSION FOR INJECTION",
    "brand": "DIPROFOS 5/2 MG/ML SUSPENSION FOR INJECTION",
    "route": "VARIOUS",
    "substance": "BETAMETHASONE DIPROPIONATE + BETAMETHASONE DISODIUM PHOSPHATE"
  },
  {
    "form": "OINTMENT",
    "brand": "DIPROSALIC 0.5/30 MG/G OINTMENT",
    "route": "TOPICAL",
    "substance": "BETAMETHASONE + SALICYLIC ACID"
  },
  {
    "form": "OINTMENT",
    "brand": "DIPROSONE 0.05 % OINTMENT",
    "route": "TOPICAL",
    "substance": "BETAMETHASONE DIPROPIONATE"
  },
  {
    "form": "CREAM",
    "brand": "DIPROSONE 0.5 MG/G CREAM",
    "route": "TOPICAL",
    "substance": "BETAMETHASONE DIPROPIONATE"
  },
  {
    "form": "ORODISPERSIBLE TABLET",
    "brand": "DISLARA 2.5 MG ORODISPERSIBLE TABLET",
    "route": "ORAL",
    "substance": "DESLORATADINE"
  },
  {
    "form": "ORODISPERSIBLE TABLET",
    "brand": "DISLARA 5 MG ORODISPERSIBLE TABLET",
    "route": "ORAL",
    "substance": "DESLORATADINE"
  },
  {
    "form": "ORODISPERSIBLE TABLET",
    "brand": "DISPRELONE -OD 20 MG ORODISPERSIBLE TABLET",
    "route": "ORAL",
    "substance": "PREDNISOLONE"
  },
  {
    "form": "ENTERIC COATED TABLET",
    "brand": "DISPRIN 81 MG ENTERIC COATED TABLET",
    "route": "ORAL",
    "substance": "ACETYLSALICYLIC ACID"
  },
  {
    "form": "CAPSULE",
    "brand": "DIVAD 10000 IU CAPSULE",
    "route": "ORAL",
    "substance": "CHOLECALCIFEROL (VITAMIN D3)"
  },
  {
    "form": "CAPSULE",
    "brand": "DIVAD 50000 IU CAPSULE",
    "route": "ORAL",
    "substance": "CHOLECALCIFEROL (VITAMIN D3)"
  },
  {
    "form": "CAPSULE",
    "brand": "DIVIDO 75 MG CAPSULE",
    "route": "ORAL",
    "substance": "DICLOFENAC SODIUM"
  },
  {
    "form": "MODIFIED RELEASE HARD CAPSULE",
    "brand": "DIVIDO COMBO 75/20 MG MODIFIED RELEASE HARD CAPSULE",
    "route": "ORAL",
    "substance": "DICLOFENAC SODIUM + OMEPRAZOLE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "DIVINUS 10 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "DAPAGLIFLOZIN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "DIVINUS 5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "DAPAGLIFLOZIN"
  },
  {
    "form": "EXTENDED RELEASE TABLET",
    "brand": "DIVINUSMET 10/1000 MG EXTENDED RELEASE TABLET",
    "route": "ORAL",
    "substance": "DAPAGLIFLOZIN + METFORMIN HCL"
  },
  {
    "form": "EXTENDED RELEASE TABLET",
    "brand": "DIVINUSMET 5/1000 MG EXTENDED RELEASE TABLET",
    "route": "ORAL",
    "substance": "DAPAGLIFLOZIN + METFORMIN HCL"
  },
  {
    "form": "TABLET",
    "brand": "DIZINIL 50 MG TABLET",
    "route": "ORAL",
    "substance": "DIMENHYDRINATE"
  },
  {
    "form": "SOLUTION FOR INFUSION",
    "brand": "DNS-SODIUM CHLORIDE AND GLUCOSE INTRAVENOUS INFUSION 0.9/5 % W/V SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "SODIUM CHLORIDE + ANHYDROUS GLUCOSE"
  },
  {
    "form": "SOLUTION FOR INFUSION",
    "brand": "DOBUTAMINE JPI 250 MG/20ML SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "DOBUTAMINE HCL"
  },
  {
    "form": "CONCENTRATE FOR SOLUTION FOR INFUSION",
    "brand": "DOCETAXEL KOANAA 160 MG/16ML CONCENTRATE FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "DOCETAXEL TRIHYDRATE"
  },
  {
    "form": "CONCENTRATE FOR SOLUTION FOR INFUSION",
    "brand": "DOCETAXEL KOANAA 20 MG/2ML CONCENTRATE FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "DOCETAXEL TRIHYDRATE"
  },
  {
    "form": "CONCENTRATE FOR SOLUTION FOR INFUSION",
    "brand": "DOCETAXEL KOANAA 80 MG/8ML CONCENTRATE FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "DOCETAXEL TRIHYDRATE"
  },
  {
    "form": "CONCENTRATE FOR SOLUTION FOR INFUSION",
    "brand": "DOCETAXEL SPC 80 MG/4ML CONCENTRATE FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "DOCETAXEL"
  },
  {
    "form": "POWDER FOR SOLUTION FOR INJECTION/INFUSION",
    "brand": "DOCINE 500 MG POWDER FOR SOLUTION FOR INJECTION/INFUSION",
    "route": "IV",
    "substance": "DAPTOMYCIN"
  },
  {
    "form": "TABLET",
    "brand": "DOLO-650 650 MG TABLET",
    "route": "ORAL",
    "substance": "PARACETAMOL"
  },
  {
    "form": "CONCENTRATE FOR SOLUTION FOR INFUSION",
    "brand": "DOMINE 40 MG/ML CONCENTRATE FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "DOPAMINE HYDROCHLORIDE"
  },
  {
    "form": "ORAL SUSPENSION",
    "brand": "DOMPERIDE 5 MG/5ML ORAL SUSPENSION",
    "route": "ORAL",
    "substance": "DOMPERIDONE"
  },
  {
    "form": "TABLET",
    "brand": "DOMPERIDONE 10 MG TABLET",
    "route": "ORAL",
    "substance": "DOMPERIDONE"
  },
  {
    "form": "ORAL SUSPENSION",
    "brand": "DOMPY 1 MG/ML ORAL SUSPENSION",
    "route": "ORAL",
    "substance": "DOMPERIDONE"
  },
  {
    "form": "TABLET",
    "brand": "DOMPY 10 MG TABLET",
    "route": "ORAL",
    "substance": "DOMPERIDONE"
  },
  {
    "form": "TABLET",
    "brand": "DOMSTAL 10 MG TABLET",
    "route": "ORAL",
    "substance": "DOMPERIDONE"
  },
  {
    "form": "ORODISPERSIBLE TABLET",
    "brand": "DONEPEZIL/GENEPHARM 10 MG ORODISPERSIBLE TABLET",
    "route": "ORAL",
    "substance": "DONEPEZIL HCl"
  },
  {
    "form": "ORODISPERSIBLE TABLET",
    "brand": "DONEPEZIL/GENEPHARM 5 MG ORODISPERSIBLE TABLET",
    "route": "ORAL",
    "substance": "DONEPEZIL HCl"
  },
  {
    "form": "ORODISPERSIBLE TABLET",
    "brand": "DONEX 10 MG ORODISPERSIBLE TABLET",
    "route": "ORAL",
    "substance": "DONEPEZIL HCl"
  },
  {
    "form": "ORODISPERSIBLE TABLET",
    "brand": "DONEX 5 MG ORODISPERSIBLE TABLET",
    "route": "ORAL",
    "substance": "DONEPEZIL HCl"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "DONIFOXATE 80 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "FEBUXOSTAT"
  },
  {
    "form": "PROLONGED RELEASE TABLETS",
    "brand": "DOPAXOL PR 0.375 MG PROLONGED RELEASE TABLETS",
    "route": "ORAL",
    "substance": "PRAMIPEXOLE DIHYDROCHLORIDE MONOHYDRATE"
  },
  {
    "form": "PROLONGED RELEASE TABLETS",
    "brand": "DOPAXOL PR 0.75 MG PROLONGED RELEASE TABLETS",
    "route": "ORAL",
    "substance": "PRAMIPEXOLE DIHYDROCHLORIDE MONOHYDRATE"
  },
  {
    "form": "PROLONGED RELEASE TABLETS",
    "brand": "DOPAXOL PR 1.5 MG PROLONGED RELEASE TABLETS",
    "route": "ORAL",
    "substance": "PRAMIPEXOLE DIHYDROCHLORIDE MONOHYDRATE"
  },
  {
    "form": "PROLONGED RELEASE TABLETS",
    "brand": "DOPAXOL PR 3 MG PROLONGED RELEASE TABLETS",
    "route": "ORAL",
    "substance": "PRAMIPEXOLE DIHYDROCHLORIDE MONOHYDRATE"
  },
  {
    "form": "GASTRO RESITANT CAPSULE",
    "brand": "DOPRILAD 120 MG GASTRO RESITANT CAPSULE",
    "route": "ORAL",
    "substance": "DIMETHYL FUMARATE"
  },
  {
    "form": "GASTRO RESITANT CAPSULE",
    "brand": "DOPRILAD 240 MG GASTRO RESITANT CAPSULE",
    "route": "ORAL",
    "substance": "DIMETHYL FUMARATE"
  },
  {
    "form": "OPTHALMIC SOLUTION",
    "brand": "DORZOPI 20 MG/ML OPTHALMIC SOLUTION",
    "route": "OPHTHALMIC",
    "substance": "DORZOLAMIDE HCL"
  },
  {
    "form": "TABLET",
    "brand": "DOSIN 2 MG TABLET",
    "route": "ORAL",
    "substance": "DOXAZOSIN"
  },
  {
    "form": "TABLET",
    "brand": "DOSIN 4 MG TABLET",
    "route": "ORAL",
    "substance": "DOXAZOSIN"
  },
  {
    "form": "TABLET",
    "brand": "DOSTINEX 0.5 MG TABLET",
    "route": "ORAL",
    "substance": "CABERGOLINE"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "DOTAREM 0.5 MMOL/ML SOLUTION FOR INJECTION",
    "route": "IV",
    "substance": "GADOTERIC ACID (DOTA + GADOLINIUM OXIDE)"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "DOVATO 50/300 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "DOLUTEGRAVIR + LAMIVUDINE"
  },
  {
    "form": "SYRUP",
    "brand": "DOXAFIN 2.5 MG/5ML SYRUP",
    "route": "ORAL",
    "substance": "DESLORATADINE"
  },
  {
    "form": "OINTMENT",
    "brand": "DOXIPROCT 40/20 MG/G OINTMENT",
    "route": "TOPICAL",
    "substance": "CALCIUM DOBESILATE + LIDOCAINE HCL"
  },
  {
    "form": "OINTMENT",
    "brand": "DOXIPROCT PLUS 40/0.25/20 MG/G OINTMENT",
    "route": "TOPICAL",
    "substance": "CALCIUM DOBESILATE + DEXAMETHASONE + LIDOCAINE HCL"
  },
  {
    "form": "CAPSULE",
    "brand": "DOXIUM 500 MG CAPSULE",
    "route": "ORAL",
    "substance": "CALCIUM DOBESILATE MONOHYDRATE"
  },
  {
    "form": "CAPSULE",
    "brand": "DOXYDAR 100 MG CAPSULE",
    "route": "ORAL",
    "substance": "DOXYCYCLINE"
  },
  {
    "form": "SYRUP",
    "brand": "DRAMYLIN - PEDIATRIC 7 MG/5ML SYRUP",
    "route": "ORAL",
    "substance": "DIPHENHYDRAMINE HCL"
  },
  {
    "form": "SYRUP",
    "brand": "DRAMYLIN 13.5/131.5 MG/5ML SYRUP",
    "route": "ORAL",
    "substance": "DIPHENHYDRAMINE HCL + AMMONIUM CHLORIDE"
  },
  {
    "form": "SHAMPOO",
    "brand": "DROF SHAMPOO 2 % SHAMPOO",
    "route": "TOPICAL",
    "substance": "KETACONAZOLE"
  },
  {
    "form": "ORAL SOLUTION",
    "brand": "DROLINA 1 MG/ML ORAL SOLUTION",
    "route": "ORAL",
    "substance": "FUROSEMIDE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "DROLINA 20 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "FUROSEMIDE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "DROLINA 40 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "FUROSEMIDE"
  },
  {
    "form": "CAPSULE",
    "brand": "DROXIL 500 MG CAPSULE",
    "route": "ORAL",
    "substance": "CEFADROXIL MONOHYDRATE"
  },
  {
    "form": "CAPSULE",
    "brand": "DUACTIN 5 MG CAPSULE",
    "route": "ORAL",
    "substance": "AMLODIPINE BESYLATE"
  },
  {
    "form": "EYE DROPS",
    "brand": "DUCRESSA  1/5 MG/ML EYE DROPS",
    "route": "OPHTHALMIC",
    "substance": "DEXAMETHASONE + LEVOFLOXACIN"
  },
  {
    "form": "TABLET",
    "brand": "DUETACT 30/2 MG TABLET",
    "route": "ORAL",
    "substance": "PIOGLITAZONE + GLIMEPIRIDE"
  },
  {
    "form": "TABLET",
    "brand": "DUETACT 30/4 MG TABLET",
    "route": "ORAL",
    "substance": "PIOGLITAZONE + GLIMEPIRIDE"
  },
  {
    "form": "SUPPOSITORY",
    "brand": "DULAX 10 MG SUPPOSITORY",
    "route": "RECTAL",
    "substance": "BISACODYL"
  },
  {
    "form": "SUPPOSITORY",
    "brand": "DULAX 5 MG SUPPOSITORY",
    "route": "RECTAL",
    "substance": "BISACODYL"
  },
  {
    "form": "SUGAR COATED TABLET",
    "brand": "DULCOLAX 5 MG SUGAR COATED TABLET",
    "route": "ORAL",
    "substance": "BISACODYL"
  },
  {
    "form": "CAPSULE",
    "brand": "DUODART 0.5/0.4  MG CAPSULE",
    "route": "ORAL",
    "substance": "DUTASTERIDE + TAMSULOSIN HCL"
  },
  {
    "form": "INTESTINAL GEL",
    "brand": "DUODOPA 20/5 MG/ML INTESTINAL GEL",
    "route": "INTESTINAL",
    "substance": "LEVODOPA + CARBIDOPA MONOHYDRATE"
  },
  {
    "form": "EYE DROPS",
    "brand": "DUOTRAV 5/0.04 MG/ML EYE DROPS",
    "route": "OPHTHALMIC",
    "substance": "TIMOLOL MALEATE 5MG/ML + TRAVOPROST 40MCG/ML"
  },
  {
    "form": "SYRUP",
    "brand": "DUPHALAC 667 G/L  SYRUP",
    "route": "ORAL",
    "substance": "LACTULOSE"
  },
  {
    "form": "TABLET",
    "brand": "DUPHASTON 10 MG TABLET",
    "route": "ORAL",
    "substance": "DYDROGESTERONE"
  },
  {
    "form": "SOLUTION FOR INJECTION IN PRE-FILLED PEN",
    "brand": "DUPIXENT 200 MG SOLUTION FOR INJECTION IN PRE-FILLED PEN",
    "route": "SC",
    "substance": "DUPILUMAB"
  },
  {
    "form": "SOLUTION FOR INJECTION IN PRE-FILLED SYRINGE",
    "brand": "DUPIXENT 200 MG SOLUTION FOR INJECTION IN PRE-FILLED SYRINGE",
    "route": "SC",
    "substance": "DUPILUMAB"
  },
  {
    "form": "SOLUTION FOR INJECTION IN PRE-FILLED PEN",
    "brand": "DUPIXENT 300 MG SOLUTION FOR INJECTION IN PRE-FILLED PEN",
    "route": "SC",
    "substance": "DUPILUMAB"
  },
  {
    "form": "SOLUTION FOR INJECTION IN PRE-FILLED SYRINGE",
    "brand": "DUPIXENT 300 MG SOLUTION FOR INJECTION IN PRE-FILLED SYRINGE",
    "route": "SC",
    "substance": "DUPILUMAB"
  },
  {
    "form": "CAPSULE",
    "brand": "DURACAN 150 MG CAPSULE",
    "route": "ORAL",
    "substance": "FLUCONAZOLE"
  },
  {
    "form": "CAPSULE",
    "brand": "DURADOX 100 MG CAPSULE",
    "route": "ORAL",
    "substance": "DOXYCYCLINE"
  },
  {
    "form": "TRANSDERMAL PATCH",
    "brand": "DUROGESIC 100 MCG/HR TRANSDERMAL PATCH",
    "route": "TRANSDERMAL",
    "substance": "FENTANYL"
  },
  {
    "form": "TRANSDERMAL PATCH",
    "brand": "DUROGESIC 12 MCG/HR TRANSDERMAL PATCH",
    "route": "TRANSDERMAL",
    "substance": "FENTANYL"
  },
  {
    "form": "TRANSDERMAL PATCH",
    "brand": "DUROGESIC 25 MCG/HR TRANSDERMAL PATCH",
    "route": "TRANSDERMAL",
    "substance": "FENTANYL"
  },
  {
    "form": "TRANSDERMAL PATCH",
    "brand": "DUROGESIC 50 MCG/HR TRANSDERMAL PATCH",
    "route": "TRANSDERMAL",
    "substance": "FENTANYL"
  },
  {
    "form": "TABLET",
    "brand": "DUSPAMEN 135 MG TABLET",
    "route": "ORAL",
    "substance": "MEBEVERINE HCL"
  },
  {
    "form": "COATED TABLET",
    "brand": "DUSPATALIN 135 MG COATED TABLET",
    "route": "ORAL",
    "substance": "MEBEVERINE HCL"
  },
  {
    "form": "CAPSULE",
    "brand": "DUSPATALIN RETARD 200 MG CAPSULE",
    "route": "ORAL",
    "substance": "MEBEVERINE HCL"
  },
  {
    "form": "SOFT GELATIN CAPSULE",
    "brand": "DUTAMAX 0.5 MG SOFT GELATIN CAPSULE",
    "route": "ORAL",
    "substance": "DUTASTERIDE"
  },
  {
    "form": "CAPSULE",
    "brand": "DUTASTERIDE 0.5 MG CAPSULE",
    "route": "ORAL",
    "substance": "DUTASTERIDE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "DUVALSA 24/26 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "VALSARTAN DISODIUM + SACUBITRIL SODIUM"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "DUVALSA 49/51 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "VALSARTAN DISODIUM + SACUBITRIL SODIUM"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "DUVALSA 97/103 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "VALSARTAN DISODIUM + SACUBITRIL SODIUM"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "DYDROFEM 10 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "DYDROGESTERONE"
  },
  {
    "form": "NASAL SPRAY",
    "brand": "DYMISTA 137/50 MCG/ACTUATION NASAL SPRAY",
    "route": "NASAL",
    "substance": "AZELASTINE HCL + FLUTICASONE PROPIONATE"
  },
  {
    "form": "POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "brand": "DYNASTAT 40 MG POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "route": "IV/IM",
    "substance": "PARECOXIB"
  },
  {
    "form": "POWDER FOR SOLUTION FOR INJECTION",
    "brand": "DYNASTAT 40 MG POWDER FOR SOLUTION FOR INJECTION",
    "route": "IV/IM",
    "substance": "PARECOXIB"
  },
  {
    "form": "POWDER FOR SOLUTION FOR INJECTION",
    "brand": "DYSPORT 300 UNITS POWDER FOR SOLUTION FOR INJECTION",
    "route": "IM/SC",
    "substance": "CLOSTRIDIUM BOTULINUM TYPE A TOXIN HAEMAGGLUTINN COMPLEX"
  },
  {
    "form": "POWDER FOR SOLUTION FOR INJECTION",
    "brand": "DYSPORT 500 UNITS POWDER FOR SOLUTION FOR INJECTION",
    "route": "IM/SC",
    "substance": "CLOSTRIDIUM BOTULINUM TYPE A TOXIN HAEMAGGLUTINN COMPLEX"
  },
  {
    "form": "EAR DROPS",
    "brand": "EARCALM 5/1 % W/V EAR DROPS",
    "route": "OTIC",
    "substance": "PHENAZONE + BENZOCAINE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "EBASTEL 20 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "EBASTINE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "EBIXA 10 mg FILM COATED TABLET",
    "route": "ORAL",
    "substance": "MEMANTINE HCL"
  },
  {
    "form": "POWDER FOR CONCENTRATE FOR SOLUTION FOR INFUSION",
    "brand": "ECALTA 100 MG POWDER FOR CONCENTRATE FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "ANIDULAFUNGIN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "ECINQ* 30 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ULIPRISTAL ACETATE"
  },
  {
    "form": "CREAM",
    "brand": "ECZADERM 0.1 %W/W CREAM",
    "route": "TOPICAL",
    "substance": "MOMETASONE FUROATE"
  },
  {
    "form": "TABLET",
    "brand": "EDARBI 40 MG TABLET",
    "route": "ORAL",
    "substance": "AZILSARTAN MEDOXOMIL POTASSIUM"
  },
  {
    "form": "TABLET",
    "brand": "EDARBI 80 MG TABLET",
    "route": "ORAL",
    "substance": "AZILSARTAN MEDOXOMIL POTASSIUM"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "EDARBYCLOR 40/12.5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "AZILSARTAN MEDOXOMIL POTASSIUM + CHLORTALIDONE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "EDARBYCLOR 40/25 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "AZILSARTAN MEDOXOMIL POTASSIUM + CHLORTALIDONE"
  },
  {
    "form": "PROLONGED RELEASE CAPSULE",
    "brand": "EFEXOR XR 150 MG PROLONGED RELEASE CAPSULE",
    "route": "ORAL",
    "substance": "VENLAFAXINE"
  },
  {
    "form": "PROLONGED RELEASE CAPSULE",
    "brand": "EFEXOR XR 75 MG PROLONGED RELEASE CAPSULE",
    "route": "ORAL",
    "substance": "VENLAFAXINE"
  },
  {
    "form": "CONCENTRATE FOR SOLUTION FOR INJECTION",
    "brand": "ELAHERE 5 MG/ML CONCENTRATE FOR SOLUTION FOR INJECTION",
    "route": "IV",
    "substance": "MIRVETUXIMAB SORAVTANSINE"
  },
  {
    "form": "CONCENTRATE FOR SOLUTION FOR INFUSION",
    "brand": "ELAPRASE 6 MG/3ML CONCENTRATE FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "IDURSULFASE"
  },
  {
    "form": "FILM-COATED TABLET",
    "brand": "ELBAG 25 MG FILM-COATED TABLET",
    "route": "ORAL",
    "substance": "ELTROMBOPAG OLAMINE"
  },
  {
    "form": "FILM-COATED TABLET",
    "brand": "ELBAG 50 MG FILM-COATED TABLET",
    "route": "ORAL",
    "substance": "ELTROMBOPAG OLAMINE"
  },
  {
    "form": "SOLUTION FOR INFUSION",
    "brand": "ELEVIDYS 1.33 X 10¹³ VECTOR GENOMES/ML SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "DELANDISTROGENE MOXEPARVOVEC"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "ELEVIT PRONATAL   FILM COATED TABLET",
    "route": "ORAL",
    "substance": "MULTIVITAMINS, MINERALS AND TRACE ELEMENTS"
  },
  {
    "form": "SOLUTION FOR INFUSION",
    "brand": "ELFONIS 400 MG/250 ML SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "MOXIFLOXACIN HCL"
  },
  {
    "form": "CREAM",
    "brand": "ELICA 0.1 % W/W CREAM",
    "route": "TOPICAL",
    "substance": "MOMETASONE FUROATE"
  },
  {
    "form": "OINTMENT",
    "brand": "ELICA 0.1 % W/W OINTMENT",
    "route": "TOPICAL",
    "substance": "MOMETASONE FUROATE"
  },
  {
    "form": "CREAM",
    "brand": "ELICA-M 20/1 MG/G CREAM",
    "route": "TOPICAL",
    "substance": "MICONAZOLE NITRATE + MOMETASONE FUROATE"
  },
  {
    "form": "OINTMENT",
    "brand": "ELICASAL 0.1/5 % W/W OINTMENT",
    "route": "TOPICAL",
    "substance": "MOMETASONE FUROATE + SALICYLIC ACID"
  },
  {
    "form": "CREAM",
    "brand": "ELIDEL 1 % CREAM",
    "route": "TOPICAL",
    "substance": "PIMECROLIMUS"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "ELIQUIS 2.5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "APIXABAN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "ELIQUIS 5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "APIXABAN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "ELITICA  500 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "LEVETIRACETAM"
  },
  {
    "form": "CUTANEOUS SPRAY",
    "brand": "ELMETACIN 10 MG/G CUTANEOUS SPRAY",
    "route": "TOPICAL",
    "substance": "INDOMETACIN"
  },
  {
    "form": "CREAM",
    "brand": "ELNA 0.1 % CREAM",
    "route": "TOPICAL",
    "substance": "MOMETASONE FUROATE"
  },
  {
    "form": "CREAM",
    "brand": "ELOCOM 0.1 %W/W CREAM",
    "route": "TOPICAL",
    "substance": "MOMETASONE FUROATE"
  },
  {
    "form": "OINTMENT",
    "brand": "ELOCOM 0.1 %W/W OINTMENT",
    "route": "TOPICAL",
    "substance": "MOMETASONE FUROATE"
  },
  {
    "form": "LOTION",
    "brand": "ELOCOM 1 MG/G LOTION",
    "route": "TOPICAL",
    "substance": "MOMETASONE FUROATE"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "ELONVA 100 MCG/0.5ML SOLUTION FOR INJECTION",
    "route": "SC",
    "substance": "CORIFOLLITROPIN ALFA"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "ELONVA 150 MCG/0.5ML SOLUTION FOR INJECTION",
    "route": "SC",
    "substance": "CORIFOLLITROPIN ALFA"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "ELPIDA 140 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "DASATINIB"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "ELPIDA 20 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "DASATINIB"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "ELPIDA 50 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "DASATINIB"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "ELPIDA 70 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "DASATINIB"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "ELREXFIO 44 MG/1.1ML SOLUTION FOR INJECTION",
    "route": "SC",
    "substance": "ELRANATAMAB"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "ELREXFIO 76 MG/1.9ML SOLUTION FOR INJECTION",
    "route": "SC",
    "substance": "ELRANATAMAB"
  },
  {
    "form": "TABLET",
    "brand": "ELTROXIN 100 MCG TABLET",
    "route": "ORAL",
    "substance": "LEVOTHYROXINE SODIUM"
  },
  {
    "form": "TABLET",
    "brand": "ELTROXIN 50 MCG TABLET",
    "route": "ORAL",
    "substance": "LEVOTHYROXINE SODIUM"
  },
  {
    "form": "CONCENTRATE FOR SOLUTION FOR INFUSION",
    "brand": "EMBESIN  40 IU/2ML CONCENTRATE FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "VASOPRESSIN"
  },
  {
    "form": "CAPSULE",
    "brand": "EMEND 80/125 MG CAPSULE",
    "route": "ORAL",
    "substance": "APREPITANT"
  },
  {
    "form": "FILM-COATED TABLET",
    "brand": "EMFLODIAZ 10 MG FILM-COATED TABLET",
    "route": "ORAL",
    "substance": "EMPAGLIFLOZIN"
  },
  {
    "form": "FILM-COATED TABLET",
    "brand": "EMFLODIAZ 25 MG FILM-COATED TABLET",
    "route": "ORAL",
    "substance": "EMPAGLIFLOZIN"
  },
  {
    "form": "SOLUTION FOR INJECTION IN PRE-FILLED SYRINGE",
    "brand": "EMGALITY 100 MG/ML SOLUTION FOR INJECTION IN PRE-FILLED SYRINGE",
    "route": "SC",
    "substance": "GALCANEZUMAB"
  },
  {
    "form": "SOLUTION FOR INJECTION IN PRE-FILLED PEN",
    "brand": "EMGALITY 120 MG/ML SOLUTION FOR INJECTION IN PRE-FILLED PEN",
    "route": "SC",
    "substance": "GALCANEZUMAB"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "EMICIPRO 500 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "CIPROFLOXACIN"
  },
  {
    "form": "DISPERSIBLE TABLET",
    "brand": "EMIFENAC 50 DT 50 MG DISPERSIBLE TABLET",
    "route": "ORAL",
    "substance": "DICLOFENAC SODIUM"
  },
  {
    "form": "CAPSULE",
    "brand": "EMILOK 20 MG CAPSULE",
    "route": "ORAL",
    "substance": "OMEPRAZOLE"
  },
  {
    "form": "CAPSULE",
    "brand": "EMILOK 40 MG CAPSULE",
    "route": "ORAL",
    "substance": "OMEPRAZOLE"
  },
  {
    "form": "TABLET",
    "brand": "EMILORA 10 MG TABLET",
    "route": "ORAL",
    "substance": "LORATADINE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "EMIROS 10 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ROSUVASTATIN CALCIUM"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "EMIROS 20 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ROSUVASTATIN CALCIUM"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "EMIROS 40 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ROSUVASTATIN CALCIUM"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "EMIROS 5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ROSUVASTATIN CALCIUM"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "EMIVANZ 500/2.5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "METFORMIN HCL + GLIBENCLAMIDE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "EMIVANZ 500/5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "METFORMIN HCL + GLIBENCLAMIDE"
  },
  {
    "form": "CREAM",
    "brand": "EMLA 5 % CREAM",
    "route": "TOPICAL",
    "substance": "LIDOCAINE + PRILOCAINE"
  },
  {
    "form": "FILM-COATED TABLET",
    "brand": "EMPAGLINAZ 10 10 MG FILM-COATED TABLET",
    "route": "ORAL",
    "substance": "EMPAGLIFLOZIN"
  },
  {
    "form": "FILM-COATED TABLET",
    "brand": "EMPAGLINAZ 25 25 MG FILM-COATED TABLET",
    "route": "ORAL",
    "substance": "EMPAGLIFLOZIN"
  },
  {
    "form": "FILM-COATED TABLET",
    "brand": "EMPAGLINAZ-M 12.5/1000 MG FILM-COATED TABLET",
    "route": "ORAL",
    "substance": "EMPAGLIFLOZIN + METFORMIN HCL"
  },
  {
    "form": "FILM-COATED TABLET",
    "brand": "EMPAGLINAZ-M 12.5/850 MG FILM-COATED TABLET",
    "route": "ORAL",
    "substance": "EMPAGLIFLOZIN + METFORMIN HCL"
  },
  {
    "form": "FILM-COATED TABLET",
    "brand": "EMPAGLINAZ-M 5/1000 MG FILM-COATED TABLET",
    "route": "ORAL",
    "substance": "EMPAGLIFLOZIN + METFORMIN HCL"
  },
  {
    "form": "FILM-COATED TABLET",
    "brand": "EMPAGLINAZ-M 5/850 MG FILM-COATED TABLET",
    "route": "ORAL",
    "substance": "EMPAGLIFLOZIN + METFORMIN HCL"
  },
  {
    "form": "TABLET",
    "brand": "EMPIXA 2.5 MG TABLET",
    "route": "ORAL",
    "substance": "APIXABAN"
  },
  {
    "form": "TABLET",
    "brand": "EMPIXA 5 MG TABLET",
    "route": "ORAL",
    "substance": "APIXABAN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "EMTRICITABINE AND TENOFOVIR DISOPROXIL FUMARATE 200/300 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "EMTRICITABINE + TENOFOVIR DISOPROXIL FUMARATE"
  },
  {
    "form": "SOLUTION FOR INJECTION IN PRE-FILLED SYRINGE",
    "brand": "ENBREL 25 MG SOLUTION FOR INJECTION IN PRE-FILLED SYRINGE",
    "route": "SC",
    "substance": "ETANERCEPT"
  },
  {
    "form": "PRE-FILLED PEN",
    "brand": "ENBREL 50 MG PRE-FILLED PEN",
    "route": "SC",
    "substance": "ETANERCEPT"
  },
  {
    "form": "SOLUTION FOR INJECTION IN PRE-FILLED SYRINGE",
    "brand": "ENBREL 50 MG SOLUTION FOR INJECTION IN PRE-FILLED SYRINGE",
    "route": "SC",
    "substance": "ETANERCEPT"
  },
  {
    "form": "POWDER FOR ORAL SOLUTION",
    "brand": "ENDARI 5 G POWDER FOR ORAL SOLUTION",
    "route": "ORAL",
    "substance": "L-GLUTAMINE"
  },
  {
    "form": "POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "brand": "ENDOGEN HP  150 IU POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "route": "IM/SC",
    "substance": "UROFOLLITROPIN"
  },
  {
    "form": "POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "brand": "ENDOGEN HP  75 IU POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "route": "IM/SC",
    "substance": "UROFOLLITROPIN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "ENDOLET 30 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "CINACALCET HCL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "ENDOLET 60 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "CINACALCET HCL"
  },
  {
    "form": "VAGINAL TABLET",
    "brand": "ENDOMETRIN 100 MG VAGINAL TABLET",
    "route": "VAGINAL",
    "substance": "PROGESTERONE"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "ENDOSA 20 MG/0.2ML SOLUTION FOR INJECTION",
    "route": "IV/SC",
    "substance": "ENOXAPARIN SODIUM"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "ENDOSA 40 MG/0.4ML SOLUTION FOR INJECTION",
    "route": "IV/SC",
    "substance": "ENOXAPARIN SODIUM"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "ENDOSA 60 MG/0.6ML SOLUTION FOR INJECTION",
    "route": "IV/SC",
    "substance": "ENOXAPARIN SODIUM"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "ENDOSA 80 MG/0.8ML SOLUTION FOR INJECTION",
    "route": "IV/SC",
    "substance": "ENOXAPARIN SODIUM"
  },
  {
    "form": "ENEMA",
    "brand": "ENEMAX 6/16 G/100ML ENEMA",
    "route": "RECTAL",
    "substance": "DISODIUM PHOSPHATE + MONOSODIUM PHOSPHATE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "ENFORZA 5/10 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "SAXAGLIPTIN + DAPAGLIFLOZIN"
  },
  {
    "form": "SUSPENSION FOR INJECTION",
    "brand": "ENGERIX-B 20 MCG/ML SUSPENSION FOR INJECTION",
    "route": "IM",
    "substance": "HEPATITIS B SURFACE ANTIGEN"
  },
  {
    "form": "SUSPENSION FOR INJECTION",
    "brand": "ENGERIX-B ADULT 20 MCG/ML SUSPENSION FOR INJECTION",
    "route": "IM",
    "substance": "HEPATITIS B SURFACE ANTIGEN"
  },
  {
    "form": "SUSPENSION FOR INJECTION",
    "brand": "ENGERIX-B JUNIOR 10 MCG/0.5ML SUSPENSION FOR INJECTION",
    "route": "IM",
    "substance": "HEPATITIS B SURFACE ANTIGEN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "ENHANCIN 1 G FILM COATED TABLET",
    "route": "ORAL",
    "substance": "AMOXICILLIN + CLAVULANIC ACID"
  },
  {
    "form": "POWDER FOR CONCENTRATE FOR SOLUTION FOR INFUSION",
    "brand": "ENHERTU 100 MG POWDER FOR CONCENTRATE FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "TRASTUZUMAB DERUXTECAN"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "ENSPRYNG 120 MG/ML SOLUTION FOR INJECTION",
    "route": "SC",
    "substance": "SATRALIZUMAB"
  },
  {
    "form": "CUTANEOUS FOAM",
    "brand": "ENSTILAR 50/0.5 MCG/G CUTANEOUS FOAM",
    "route": "TOPICAL",
    "substance": "CALCIPOTRIOL MONOHYDRATE + BETAMETHASONE DIPROPIONATE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "ENTAPRO 10 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ESCITALOPRAM OXALATE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "ENTAPRO 20 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ESCITALOPRAM OXALATE"
  },
  {
    "form": "CAPSULE",
    "brand": "ENTEROGERMINA 2 BILLION CAPSULE",
    "route": "ORAL",
    "substance": "SPORES OF POLY-ANTIBIOTIC RESISTANT BACILLUS CLAUSII"
  },
  {
    "form": "ORAL SUSPENSION",
    "brand": "ENTEROGERMINA 2 BILLION/5ML ORAL SUSPENSION",
    "route": "ORAL",
    "substance": "SPORES OF POLY-ANTIBIOTIC RESISTANT BACILLUS CLAUSII"
  },
  {
    "form": "PROLONGED RELEASE CAPSULE",
    "brand": "ENTOCORT 3 MG PROLONGED RELEASE CAPSULE",
    "route": "ORAL",
    "substance": "BUDESONIDE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "ENTRESTO 100 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "SACUBITRIL + VALSARTAN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "ENTRESTO 200 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "SACUBITRIL + VALSARTAN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "ENTRESTO 50 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "SACUBITRIL + VALSARTAN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "ENTRILIV 0.5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ENTECAVIR"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "ENTRILIV 1 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ENTECAVIR"
  },
  {
    "form": "ASOLUTION FOR INJECTION IN PRE-FILLED SYRINGE",
    "brand": "ENTYVIO 108 MG ASOLUTION FOR INJECTION IN PRE-FILLED SYRINGE",
    "route": "SC",
    "substance": "VEDOLIZUMAB"
  },
  {
    "form": "SOLUTION FOR INJECTION IN PRE-FILLED PEN",
    "brand": "ENTYVIO 108 MG SOLUTION FOR INJECTION IN PRE-FILLED PEN",
    "route": "SC",
    "substance": "VEDOLIZUMAB"
  },
  {
    "form": "POWDER FOR CONCENTRATE FOR SOLUTION FOR INFUSION",
    "brand": "ENTYVIO 300 MG POWDER FOR CONCENTRATE FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "VEDOLIZUMAB"
  },
  {
    "form": "ENTERIC COATED TABLET",
    "brand": "ENZYSTAL P   ENTERIC COATED TABLET",
    "route": "ORAL",
    "substance": "PANCREAS POWDER PH.EUR EQUIVALENT TO AMYLASE ACTIVITY 4200 PH. EUR. UNITS, LIPASE ACTIVITY 3500 PH. EUR. UNITS, PROTEASE ACTIVITY 250 PH. EUR. UNITS"
  },
  {
    "form": "CAPSULE",
    "brand": "EPANUTIN 100 MG CAPSULE",
    "route": "ORAL",
    "substance": "PHENYTOIN SODIUM"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "EPHEDRINE HCL 30 MG/ML SOLUTION FOR INJECTION",
    "route": "IV",
    "substance": "EPHEDRINE HCL"
  },
  {
    "form": "POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "brand": "EPICEPHIN 1 G POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "route": "IM",
    "substance": "CEFTRIAXONE DISODIUM HEMIHEPTAHYDRATE"
  },
  {
    "form": "POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "brand": "EPICEPHIN 500 MG POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "route": "IM",
    "substance": "CEFTRIAXONE"
  },
  {
    "form": "SYRUP",
    "brand": "EPICITAM 100 MG/ML SYRUP",
    "route": "ORAL",
    "substance": "LEVETIRACETAM"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "EPICITAM 1000 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "LEVETIRACETAM"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "EPICITAM 500 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "LEVETIRACETAM"
  },
  {
    "form": "POWDER FOR SOLUTION FOR INJECTION",
    "brand": "EPICOCILLIN 1 GRAM POWDER FOR SOLUTION FOR INJECTION",
    "route": "IV/IM",
    "substance": "AMPICILLIN"
  },
  {
    "form": "POWDER FOR SOLUTION FOR INJECTION",
    "brand": "EPICOCILLIN 500 MG POWDER FOR SOLUTION FOR INJECTION",
    "route": "IV/IM",
    "substance": "AMPICILLIN"
  },
  {
    "form": "GEL",
    "brand": "EPIDUO FORTE 0.3/2.5 % GEL",
    "route": "TOPICAL",
    "substance": "ADAPALENE + BENZOYL PEROXIDE"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "EPIFENAC 75 MG/3ML SOLUTION FOR INJECTION",
    "route": "IV/IM",
    "substance": "DICLOFENAC SODIUM"
  },
  {
    "form": "FILM-COATED TABLET",
    "brand": "EPIGRAIN 50 MG FILM-COATED TABLET",
    "route": "ORAL",
    "substance": "TOPIRAMATE"
  },
  {
    "form": "CAPSULE",
    "brand": "EPILAT 10 MG CAPSULE",
    "route": "ORAL",
    "substance": "NIFEDIPINE"
  },
  {
    "form": "EFFERVESCENT GRANULES",
    "brand": "EPIMAG 2.125 G  EFFERVESCENT GRANULES",
    "route": "ORAL",
    "substance": "MAGNESIUM CITRATE"
  },
  {
    "form": "EFFERVESCENT POWDER",
    "brand": "EPIMAG 2.125 G EFFERVESCENT POWDER",
    "route": "ORAL",
    "substance": "MAGNESIUM CITRATE"
  },
  {
    "form": "POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "brand": "EPINOSINE B FORTE 0.5/10/20/50 MG POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "route": "IM",
    "substance": "CYANOCOBALAMIN + ADENOSINE TRIPHOSPHATE +  NICOTINAMIDE + COCARBOXYLASE"
  },
  {
    "form": "CAPSULE",
    "brand": "EPIRAZOLE 20 MG CAPSULE",
    "route": "ORAL",
    "substance": "OMEPRAZOLE"
  },
  {
    "form": "OPHTHALMIC SOLUTION",
    "brand": "EPIROCIN  0.3 % OPHTHALMIC SOLUTION",
    "route": "OPHTHALMIC",
    "substance": "CIPROFLOXACIN"
  },
  {
    "form": "STERILE EYE DROPS",
    "brand": "EPISOPT 20.0/5.0 MG/ML STERILE EYE DROPS",
    "route": "OPHTHALMIC",
    "substance": "DORZOLAMIDE HCL + TIMOLOL MALEATE"
  },
  {
    "form": "SYRUP",
    "brand": "EPIVAL 200 MG/5ML SYRUP",
    "route": "ORAL",
    "substance": "SODIUM VALPROATE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "EPSARA 25 25 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "EPLERENONE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "EPSARA 50 50 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "EPLERENONE"
  },
  {
    "form": "EFFERVESCENT TABLET",
    "brand": "EQUAMOL 500 MG EFFERVESCENT TABLET",
    "route": "ORAL",
    "substance": "PARACETAMOL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "ERADOCIN 500 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "LEVOFLOXACIN HEMIHYDRATE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "ERADOCIN 750 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "LEVOFLOXACIN HEMIHYDRATE"
  },
  {
    "form": "SOLUTION FOR INJECTION IN PRE-FILLED SYRINGE",
    "brand": "ERANFU 250 MG/5ML SOLUTION FOR INJECTION IN PRE-FILLED SYRINGE",
    "route": "IM",
    "substance": "FULVESTRANT"
  },
  {
    "form": "SOLUTION FOR INFUSION",
    "brand": "ERBITUX 5 MG/ML SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "CETUXIMAB"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "ERECTA 100 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "SILDENAFIL CITRATE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "ERECTA 50 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "SILDENAFIL CITRATE"
  },
  {
    "form": "SOLUTION FOR INJECTION IN PRE-FILLED SYRINGE",
    "brand": "ERELZI 25 MG/0.5ML SOLUTION FOR INJECTION IN PRE-FILLED SYRINGE",
    "route": "SC",
    "substance": "ETANERCEPT"
  },
  {
    "form": "SOLUTION FOR INJECTION IN PRE-FILLED PEN",
    "brand": "ERELZI 50 MG/ML SOLUTION FOR INJECTION IN PRE-FILLED PEN",
    "route": "SC",
    "substance": "ETANERCEPT"
  },
  {
    "form": "SOLUTION FOR INJECTION IN PRE-FILLED SYRINGE",
    "brand": "ERELZI 50 MG/ML SOLUTION FOR INJECTION IN PRE-FILLED SYRINGE",
    "route": "SC",
    "substance": "ETANERCEPT"
  },
  {
    "form": "CAPSULE",
    "brand": "ERIVEDGE 150 MG CAPSULE",
    "route": "ORAL",
    "substance": "VISMODEGIB"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "ERLEADA 240 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "APALUTAMIDE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "ERLEADA 60 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "APALUTAMIDE"
  },
  {
    "form": "EYE OINTMENT",
    "brand": "EROCIN 0.5 % EYE OINTMENT",
    "route": "OPHTHALMIC",
    "substance": "ERYTHROMYCIN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "EROMYCIN 250 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ERYTHROMYCIN"
  },
  {
    "form": "HARD CAPSULE",
    "brand": "ERVALI 10 MG HARD CAPSULE",
    "route": "ORAL",
    "substance": "LENALIDOMIDE"
  },
  {
    "form": "HARD CAPSULE",
    "brand": "ERVALI 15 MG HARD CAPSULE",
    "route": "ORAL",
    "substance": "LENALIDOMIDE"
  },
  {
    "form": "HARD CAPSULE",
    "brand": "ERVALI 25 MG HARD CAPSULE",
    "route": "ORAL",
    "substance": "LENALIDOMIDE"
  },
  {
    "form": "HARD CAPSULE",
    "brand": "ERVALI 5 MG HARD CAPSULE",
    "route": "ORAL",
    "substance": "LENALIDOMIDE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "ESBRIET 267 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "PIRFENIDONE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "ESBRIET 801 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "PIRFENIDONE"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "ESMERON 50 MG/5ML SOLUTION FOR INJECTION",
    "route": "IV",
    "substance": "ROCURONIUM BROMIDE"
  },
  {
    "form": "POWDER FOR SOLUTION FOR IV INJECTION OR INFUSION",
    "brand": "ESOBLOK 40 MG POWDER FOR SOLUTION FOR IV INJECTION OR INFUSION",
    "route": "IV",
    "substance": "ESOMEPRAZOLE SODIUM"
  },
  {
    "form": "POWDER FOR SOLUTION FOR INJECTION/INFUSION",
    "brand": "ESOLAB 40 MG POWDER FOR SOLUTION FOR INJECTION/INFUSION",
    "route": "IV",
    "substance": "ESOMEPRAZOLE SODIUM"
  },
  {
    "form": "GASTRO RESISTANT TABLET",
    "brand": "ESOMEP 20 MG GASTRO RESISTANT TABLET",
    "route": "ORAL",
    "substance": "ESOMEPRAZOLE MAGNESIUM DIHYDRATE"
  },
  {
    "form": "GASTRO RESISTANT TABLET",
    "brand": "ESOMEP 40 MG GASTRO RESISTANT TABLET",
    "route": "ORAL",
    "substance": "ESOMEPRAZOLE MAGNESIUM DIHYDRATE"
  },
  {
    "form": "FILM-COATED TABLET",
    "brand": "ESTOR 10 MG FILM-COATED TABLET",
    "route": "ORAL",
    "substance": "ESCITALOPRAM"
  },
  {
    "form": "FILM-COATED TABLET",
    "brand": "ESTOR 20 MG FILM-COATED TABLET",
    "route": "ORAL",
    "substance": "ESCITALOPRAM"
  },
  {
    "form": "TRANSDERMAL PATCH",
    "brand": "ESTRADIOL TRANSDERMAL SYSTEM 0.1 MG/DAY TRANSDERMAL PATCH",
    "route": "TRANSDERMAL",
    "substance": "ESTRADIOL (HEMIHYDRATE, MICRONIZED)"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "ETOXA 120 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ETORICOXIB"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "ETOXA 60 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ETORICOXIB"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "ETOXA 90 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ETORICOXIB"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "ETOXIB-120 120 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ETORICOXIB"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "ETOXIB-60 60 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ETORICOXIB"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "ETOXIB-90 90 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ETORICOXIB"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "ETOXTOR 120 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ETORICOXIB"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "ETOXTOR 60 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ETORICOXIB"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "ETOXTOR 90 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ETORICOXIB"
  },
  {
    "form": "TABLET",
    "brand": "EUCARBON 180/105/50/25 MG TABLET",
    "route": "ORAL",
    "substance": "ACTIVATED CHARCOAL+ SENNAE FOLIUM + SULFUR + RHEI RADIX (EXTRACT)"
  },
  {
    "form": "TABLET",
    "brand": "EUTHYROX 100 MCG TABLET",
    "route": "ORAL",
    "substance": "LEVOTHYROXINE SODIUM"
  },
  {
    "form": "TABLET",
    "brand": "EUTHYROX 150 MCG TABLET",
    "route": "ORAL",
    "substance": "LEVOTHYROXINE SODIUM"
  },
  {
    "form": "TABLET",
    "brand": "EUTHYROX 25 MCG TABLET",
    "route": "ORAL",
    "substance": "LEVOTHYROXINE SODIUM"
  },
  {
    "form": "TABLET",
    "brand": "EUTHYROX 50 MCG TABLET",
    "route": "ORAL",
    "substance": "LEVOTHYROXINE SODIUM"
  },
  {
    "form": "SUSPENSION FOR INJECTION",
    "brand": "EUVAX B 10 MCG/0.5ML SUSPENSION FOR INJECTION",
    "route": "IM",
    "substance": "PURIFIED HEPATITIS B SURFACE ANTIGEN"
  },
  {
    "form": "SUSPENSION FOR INJECTION",
    "brand": "EUVAX B 20 MCG/ML SUSPENSION FOR INJECTION",
    "route": "IM",
    "substance": "PURIFIED HEPATITIS B SURFACE ANTIGEN"
  },
  {
    "form": "SYRUP",
    "brand": "EVA Q 3.335 G/5ML SYRUP",
    "route": "ORAL",
    "substance": "LACTULOSE"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "EVENITY 105 MG/1.17ML SOLUTION FOR INJECTION",
    "route": "SC",
    "substance": "ROMOSOZUMAB"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "EVOKA 30 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "DAPOXETINE HCL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "EVOKA 60 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "DAPOXETINE HCL"
  },
  {
    "form": "TRANSDERMAL PATCH",
    "brand": "EVRA 203/34 MCG TRANSDERMAL PATCH",
    "route": "TOPICAL",
    "substance": "NORELGESTROMIN + ETHINYLESTRADIOL"
  },
  {
    "form": "POWDER FOR ORAL SOLUTION",
    "brand": "EVRYSDI 0.75 MG/ML POWDER FOR ORAL SOLUTION",
    "route": "ORAL",
    "substance": "RISDIPLAM"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "EVRYSDI 5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "RISDIPLAM"
  },
  {
    "form": "POWDER FOR CONCENTRATE FOR SOLUTION FOR INFUSION",
    "brand": "EXBLIFEP 2.5 G POWDER FOR CONCENTRATE FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "CEFEPIME + ENMETAZOBACTAM"
  },
  {
    "form": "CAPSULE",
    "brand": "EXDART 0.5 MG CAPSULE",
    "route": "ORAL",
    "substance": "DUTASTERIDE"
  },
  {
    "form": "TRANSDERMAL PATCH",
    "brand": "EXELON 4.6 MG/24H TRANSDERMAL PATCH",
    "route": "TOPICAL",
    "substance": "RIVASTIGMINE"
  },
  {
    "form": "TRANSDERMAL PATCH",
    "brand": "EXELON 9.5 MG/24H TRANSDERMAL PATCH",
    "route": "TOPICAL",
    "substance": "RIVASTIGMINE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "EXFORGE 10/160 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "AMLODIPINE BESYLATE + VALSARTAN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "EXFORGE 5/160 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "AMLODIPINE BESYLATE + VALSARTAN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "EXFORGE HCT 10/12.5/160 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "AMLODIPINE BESYLATE + HYDROCHLOROTHIAZIDE + VALSARTAN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "EXFORGE HCT 5/12.5/160 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "AMLODIPINE BESYLATE + HYDROCHLOROTHIAZIDE + VALSARTAN"
  },
  {
    "form": "DISPERSIBLE TABLET",
    "brand": "EXJADE 125 MG DISPERSIBLE TABLET",
    "route": "ORAL",
    "substance": "DEFERASIROX"
  },
  {
    "form": "DISPERSIBLE TABLET",
    "brand": "EXJADE 250 MG DISPERSIBLE TABLET",
    "route": "ORAL",
    "substance": "DEFERASIROX"
  },
  {
    "form": "DISPERSIBLE TABLET",
    "brand": "EXJADE 500 MG DISPERSIBLE TABLET",
    "route": "ORAL",
    "substance": "DEFERASIROX"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "EXOFEN 120 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "FEXOFENADINE HCL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "EXOFEN 180 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "FEXOFENADINE HCL"
  },
  {
    "form": "ORODISPERSIBLE TABLET",
    "brand": "EXOPEX 10 MG ORODISPERSIBLE TABLET",
    "route": "ORAL",
    "substance": "ESCITALOPRAM"
  },
  {
    "form": "ORODISPERSIBLE TABLET",
    "brand": "EXOPEX 20 MG ORODISPERSIBLE TABLET",
    "route": "ORAL",
    "substance": "ESCITALOPRAM"
  },
  {
    "form": "SOLUTION FOR PERITONEAL DIALYSIS",
    "brand": "EXTRANEAL 7.5 % W/V SOLUTION FOR PERITONEAL DIALYSIS",
    "route": "INTRAPERITONEAL",
    "substance": "ICODEXTRIN 75G/L + SODIUM CHLORIDE PH.EUR. 5.4G/L + CALCIUM CHLORIDE DIHYDRATE PH.EUR. 0.257G/L + MAGNESIUM CHLORIDE HEXAHYDRATE PH.EUR. 0.051G/L & SODIUM S- LACTATE SOLUTION PH.EUR. 4.5G/L"
  },
  {
    "form": "SYRUP",
    "brand": "EXYLIN 14 MG/5ML SYRUP",
    "route": "ORAL",
    "substance": "DIPHENHYDRAMINE HCL"
  },
  {
    "form": "SYRUP",
    "brand": "EXYLIN PAEDIATRIC 7 MG/5ML SYRUP",
    "route": "ORAL",
    "substance": "DIPHENHYDRAMINE HCL + MENTHOL"
  },
  {
    "form": "SYRUP",
    "brand": "EXYM 0.75/5 G/100ML SYRUP",
    "route": "ORAL",
    "substance": "IVY LEAF EXTRACT + THYME FLUID EXTRACT"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "EYLEA 114.3 MG/ML SOLUTION FOR INJECTION",
    "route": "INTRAVITREAL",
    "substance": "AFLIBERCEPT"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "EYLEA 40 MG/ML SOLUTION FOR INJECTION",
    "route": "INTRAVITREAL",
    "substance": "AFLIBERCEPT"
  },
  {
    "form": "CREAM",
    "brand": "EZADERM 20 % CREAM",
    "route": "TOPICAL",
    "substance": "FUSIDIC ACID + BETAMETHASONE VALERATE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "EZEAIR 10 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "MONTELUKAST SODIUM"
  },
  {
    "form": "CHEWABLE TABLET",
    "brand": "EZEAIR 4 MG CHEWABLE TABLET",
    "route": "ORAL",
    "substance": "MONTELUKAST SODIUM"
  },
  {
    "form": "CHEWABLE TABLET",
    "brand": "EZEAIR 5 MG CHEWABLE TABLET",
    "route": "ORAL",
    "substance": "MONTELUKAST SODIUM"
  },
  {
    "form": "TABLET",
    "brand": "EZECHOL 10 MG TABLET",
    "route": "ORAL",
    "substance": "EZETIMIBE"
  },
  {
    "form": "TABLET",
    "brand": "EZETROL 10 MG TABLET",
    "route": "ORAL",
    "substance": "EZETIMIBE"
  },
  {
    "form": "SYRUP",
    "brand": "EZILAX 10 G/15ML SYRUP",
    "route": "ORAL",
    "substance": "LACTULOSE"
  },
  {
    "form": "SYRUP",
    "brand": "EZIPECT 4 MG/5ML SYRUP",
    "route": "ORAL",
    "substance": "BROMHEXINE HCL"
  },
  {
    "form": "TABLET",
    "brand": "EZIPECT 8 MG TABLET",
    "route": "ORAL",
    "substance": "BROMHEXINE HCL"
  },
  {
    "form": "TABLET",
    "brand": "EZISTA 10 MG TABLET",
    "route": "ORAL",
    "substance": "EZETIMIBE"
  },
  {
    "form": "DELAYED RELEASE CAPSULE",
    "brand": "EZOLE 20 20 MG DELAYED RELEASE CAPSULE",
    "route": "ORAL",
    "substance": "ESOMEPRAZOLE"
  },
  {
    "form": "DELAYED RELEASE CAPSULE",
    "brand": "EZOLE 40 40 MG DELAYED RELEASE CAPSULE",
    "route": "ORAL",
    "substance": "ESOMEPRAZOLE"
  },
  {
    "form": "LYOPHILIZED POWDER FOR INJECTION",
    "brand": "EZOLE 40 MG LYOPHILIZED POWDER FOR INJECTION",
    "route": "IV",
    "substance": "ESOMEPRAZOLE SODIUM"
  },
  {
    "form": "TABLET",
    "brand": "EZ-ONE* 1.5 MG TABLET",
    "route": "ORAL",
    "substance": "LEVONORGESTREL"
  },
  {
    "form": "HARD CAPSULE",
    "brand": "FABHALTA 200 MG HARD CAPSULE",
    "route": "ORAL",
    "substance": "IPTACOPAN"
  },
  {
    "form": "POWDER FOR CONCENTRATE FOR SOLUTION FOR INFUSION",
    "brand": "FABRAZYME 35 MG POWDER FOR CONCENTRATE FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "AGALSIDASE BETA"
  },
  {
    "form": "POWDER FOR CONCENTRATE FOR SOLUTION FOR INFUSION",
    "brand": "FABRAZYME 5 MG POWDER FOR CONCENTRATE FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "AGALSIDASE BETA"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "FACTIVE 320 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "GEMIFLOXACIN MESYLATE"
  },
  {
    "form": "TABLET",
    "brand": "FAMODAR 20 MG TABLET",
    "route": "ORAL",
    "substance": "FAMOTIDINE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "FAMODAR 40 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "FAMOTIDINE"
  },
  {
    "form": "TABLET",
    "brand": "FAMOPSIN 20 MG TABLET",
    "route": "ORAL",
    "substance": "FAMOTIDINE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "FAMOPSIN 40 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "FAMOTIDINE"
  },
  {
    "form": "PROLONGED RELEASE TABLET",
    "brand": "FAMPYRA 10 MG PROLONGED RELEASE TABLET",
    "route": "ORAL",
    "substance": "FAMPRIDINE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "FAMVIR 125 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "FAMCICLOVIR"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "FAMVIR 250 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "FAMCICLOVIR"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "FAMVIR 500 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "FAMCICLOVIR"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "FARINOX 100 MG/ML (10,000IU) SOLUTION FOR INJECTION",
    "route": "IV/SC",
    "substance": "ENOXAPARIN SODIUM"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "FARINOX 20 MG/0.2ML (2000IU) SOLUTION FOR INJECTION",
    "route": "IV/SC",
    "substance": "ENOXAPARIN SODIUM"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "FARINOX 40 MG/0.4ML (4000IU) SOLUTION FOR INJECTION",
    "route": "IV/SC",
    "substance": "ENOXAPARIN SODIUM"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "FARINOX 60 MG/0.6ML (6000IU) SOLUTION FOR INJECTION",
    "route": "IV/SC",
    "substance": "ENOXAPARIN SODIUM"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "FARINOX 80 MG/0.8ML (8000IU) SOLUTION FOR INJECTION",
    "route": "IV/SC",
    "substance": "ENOXAPARIN SODIUM"
  },
  {
    "form": "SOLUTION FOR INJECTION IN PRE-FILLED PEN",
    "brand": "FASENRA 30 MG/ML SOLUTION FOR INJECTION IN PRE-FILLED PEN",
    "route": "SC",
    "substance": "BENRALIZUMAB"
  },
  {
    "form": "SOLUTION FOR INJECTION IN PRE-FILLED SYRINGE",
    "brand": "FASENRA 30 MG/ML SOLUTION FOR INJECTION IN PRE-FILLED SYRINGE",
    "route": "SC",
    "substance": "BENRALIZUMAB"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "FASLODEX 250 MG/5ML SOLUTION FOR INJECTION",
    "route": "IM",
    "substance": "FULVESTRANT"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "FAST-FLAM 50 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "DICLOFENAC POTASSIUM"
  },
  {
    "form": "GEL",
    "brand": "FASTUM GEL (DISPENSER) 2.5 %W/W GEL",
    "route": "TOPICAL",
    "substance": "KETOPROFEN"
  },
  {
    "form": "GEL",
    "brand": "FASTUM GEL 2.5 %W/W GEL",
    "route": "TOPICAL",
    "substance": "KETOPROFEN"
  },
  {
    "form": "POWDER AND SOLVENT FOR CONCENTRATE FOR SOLUTION FOR INFUSION",
    "brand": "FASTURTEC 1.5 MG/ML POWDER AND SOLVENT FOR CONCENTRATE FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "RASBURICASE"
  },
  {
    "form": "CAPSULE",
    "brand": "FEGONA 0.5 MG CAPSULE",
    "route": "ORAL",
    "substance": "FINGOLIMOD HCL"
  },
  {
    "form": "POWDER AND SOLVENT FOR SOLUTION FOR INFUSION",
    "brand": "FEIBA 1000 U/20ML POWDER AND SOLVENT FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "FACTOR VIII INHIBITOR BYPASSING ACTIVITY"
  },
  {
    "form": "POWDER AND SOLVENT FOR SOLUTION FOR INFUSION",
    "brand": "FEIBA 500 U/10ML POWDER AND SOLVENT FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "FACTOR VIII INHIBITOR BYPASSING ACTIVITY"
  },
  {
    "form": "DISPERSIBLE TABLET",
    "brand": "FELDENE 20 MG DISPERSIBLE TABLET",
    "route": "ORAL",
    "substance": "PIROXICAM"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "FELIZ S 10 10 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ESCITALOPRAM OXALATE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "FELIZ S 20 20 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ESCITALOPRAM OXALATE"
  },
  {
    "form": "TABLET",
    "brand": "FEMAPLEX 2.5 MG TABLET",
    "route": "ORAL",
    "substance": "LETROZOLE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "FEMARA 2.5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "LETROZOL"
  },
  {
    "form": "TABLET",
    "brand": "FENDOL DS 500 MG TABLET",
    "route": "ORAL",
    "substance": "MEFENAMIC ACID"
  },
  {
    "form": "ORAL DROPS",
    "brand": "FENISTIL 0.1 % ORAL DROPS",
    "route": "ORAL",
    "substance": "DIMETINDENE MALEATE"
  },
  {
    "form": "GEL",
    "brand": "FENISTIL 1 MG/G GEL",
    "route": "TOPICAL",
    "substance": "DIMETINDENE MALEATE"
  },
  {
    "form": "CAPSULE",
    "brand": "FENOTOR 134 134 MG CAPSULE",
    "route": "ORAL",
    "substance": "FENOFIBRATE"
  },
  {
    "form": "CAPSULE",
    "brand": "FENOTOR 200 200 MG CAPSULE",
    "route": "ORAL",
    "substance": "FENOFIBRATE"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "FENTANYL 50 MCG/ML SOLUTION FOR INJECTION",
    "route": "IV/IM",
    "substance": "FENTANYL"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "FENTANYL KALCEKS 0.05 MG/ML SOLUTION FOR INJECTION",
    "route": "IV/IM",
    "substance": "FENTANYL"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "FENTANYL -PIRAMAL 0.05 MG/ML SOLUTION FOR INJECTION",
    "route": "IV",
    "substance": "FENTANYL CITRATE"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "FERADEF 100 MG/5ML SOLUTION FOR INJECTION",
    "route": "IV",
    "substance": "IRON SUCROSE"
  },
  {
    "form": "SOLUTION FOR INJECTION OR INFUSION",
    "brand": "FERAPPLIC 500 MG/10ML SOLUTION FOR INJECTION OR INFUSION",
    "route": "IV",
    "substance": "FERRIC CARBOXYMALTOSE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "FEREMAZOL 2.5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "LETROZOLE"
  },
  {
    "form": "DISPERSION FOR INJECTION/INFUSION",
    "brand": "FERINJECT 50 MG/ML DISPERSION FOR INJECTION/INFUSION",
    "route": "IV/IM",
    "substance": "FERRIC CARBOXYMALTOSE"
  },
  {
    "form": "SOLUTION FOR INJECTION/INFUSION",
    "brand": "FEROMAX 20 MG/ML SOLUTION FOR INJECTION/INFUSION",
    "route": "IV",
    "substance": "IRON SUCROSE"
  },
  {
    "form": "ORAL DROPS",
    "brand": "FEROMIN 125 MG/ML ORAL DROPS",
    "route": "ORAL",
    "substance": "FERROUS SULFATE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "FEROMIN 190 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "DRIED FERROUS SULFATE"
  },
  {
    "form": "SOLUTION FOR INJECTION/INFUSION",
    "brand": "FEROSAC 100 MG/5ML SOLUTION FOR INJECTION/INFUSION",
    "route": "IV",
    "substance": "IRON (AS IRON III HYDROXIDE SUCROSE COMPLEX)"
  },
  {
    "form": "TABLET",
    "brand": "FEROSE 100 MG TABLET",
    "route": "ORAL",
    "substance": "IRON (AS IRON III POLYMALTOSE)"
  },
  {
    "form": "SYRUP",
    "brand": "FEROSE 50 MG/5ML SYRUP",
    "route": "ORAL",
    "substance": "IRON (AS IRON III HYDROXIDE POLYMALTOSE COMPLEX)"
  },
  {
    "form": "TABLET",
    "brand": "FEROSE-F 100/0.35 MG TABLET",
    "route": "ORAL",
    "substance": "IRON (AS IRON III POLYMALTOSE) + FOLIC ACID"
  },
  {
    "form": "MODIFIED RELEASE TABLET",
    "brand": "FERRIPROX 1000 MG MODIFIED RELEASE TABLET",
    "route": "ORAL",
    "substance": "DEFERIPRONE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "FERRIPROX 500 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "DEFERIPRONE"
  },
  {
    "form": "CAPSULE",
    "brand": "FERROFOL 150/0.5 MG CAPSULE",
    "route": "ORAL",
    "substance": "DRIED FERROUS SULFATE + FOLIC ACID"
  },
  {
    "form": "TABLET",
    "brand": "FERTAB-50 50 MG TABLET",
    "route": "ORAL",
    "substance": "CLOMIFENE CITRATE"
  },
  {
    "form": "SUPPOSITORY",
    "brand": "FEVADOL 200 MG SUPPOSITORY",
    "route": "RECTAL",
    "substance": "PARACETAMOL"
  },
  {
    "form": "SUPPOSITORY",
    "brand": "FEVADOL 350 MG SUPPOSITORY",
    "route": "RECTAL",
    "substance": "PARACETAMOL"
  },
  {
    "form": "TABLET",
    "brand": "FEVADOL 500 MG TABLET",
    "route": "ORAL",
    "substance": "PARACETAMOL"
  },
  {
    "form": "TABLET",
    "brand": "FEVADOL EXTRA 500/65 MG TABLET",
    "route": "ORAL",
    "substance": "PARACETAMOL + CAFFEINE"
  },
  {
    "form": "TABLET",
    "brand": "FEVADOL PLUS 500/30/8 MG TABLET",
    "route": "ORAL",
    "substance": "PARACETAMOL + CAFFEINE +  CODEINE PHOSPHATE"
  },
  {
    "form": "TABLET",
    "brand": "FEVADOL PLUS 500/8/30 MG TABLET",
    "route": "ORAL",
    "substance": "PARACETAMOL + CODEINE PHOSPHATE + CAFFEINE"
  },
  {
    "form": "SYRUP",
    "brand": "FEVADOL SUGAR FREE 160 MG/5ML SYRUP",
    "route": "ORAL",
    "substance": "PARACETAMOL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "FEVEROL ADVANCE 500 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "PARACETAMOL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "FEVEROL EXTRA 500/65 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "PARACETAMOL + CAFFEINE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "FEXA-120 120 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "FEXOFENADINE HCL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "FEXA-180 180 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "FEXOFENADINE HCL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "FEXODINE 120 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "FEXOFENADINE HCL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "FEXODINE 180 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "FEXOFENADINE HCL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "FEXOEZ 180 180 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "FEXOFENADINE HCL"
  },
  {
    "form": "TABLET",
    "brand": "FEXOTEL 120 MG TABLET",
    "route": "ORAL",
    "substance": "FEXOFENADINE HYDROCHLORIDE"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "FIASP 100 IU/ML SOLUTION FOR INJECTION",
    "route": "SC/IV",
    "substance": "INSULIN ASPART"
  },
  {
    "form": "SOLUTION FOR INJECTION IN PRE-FILLED PEN",
    "brand": "FIASP FLEX TOUCH 100 IU/ML SOLUTION FOR INJECTION IN PRE-FILLED PEN",
    "route": "SC",
    "substance": "INSULIN ASPART"
  },
  {
    "form": "SOLUTION FOR INJECTION IN CARTRIDGE",
    "brand": "FIASP PENFILL 100 IU/ML SOLUTION FOR INJECTION IN CARTRIDGE",
    "route": "SC",
    "substance": "INSULIN ASPART"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "FIBGAL 145 145 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "FENOFIBRATE"
  },
  {
    "form": "HARD GELATIN CAPSULE",
    "brand": "FIGOMS 0.5 (FINGOLIMOD CAPSULE 0.5 MG) 0.5 MG HARD GELATIN CAPSULE",
    "route": "ORAL",
    "substance": "FINGOLIMOD HYDROCHLORIDE"
  },
  {
    "form": "ORAL SOLUTION",
    "brand": "FINALLERG 1 MG/ML ORAL SOLUTION",
    "route": "ORAL",
    "substance": "CETIRIZINE DIHYDROCHLORIDE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "FINASID 5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "FINASTERIDE"
  },
  {
    "form": "HARD GELATIN CAPSULE",
    "brand": "FINGOLIMOD KOANAA 0.5 MG HARD GELATIN CAPSULE",
    "route": "ORAL",
    "substance": "FINGOLIMOD HCL"
  },
  {
    "form": "HARD GELATIN CAPSULE",
    "brand": "FINGOLIMOD TILLOMED 0.5 MG HARD GELATIN CAPSULE",
    "route": "ORAL",
    "substance": "FINGOLIMOD HCL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "FINISCAR 5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "FINASTERIDE"
  },
  {
    "form": "CUTANEOUS SPRAY",
    "brand": "FINJUVE 2.275 MG/ML CUTANEOUS SPRAY",
    "route": "TOPICAL",
    "substance": "FINASTERIDE"
  },
  {
    "form": "CAPSULE",
    "brand": "FINMOD 0.5 MG CAPSULE",
    "route": "ORAL",
    "substance": "FINGOLIMOD"
  },
  {
    "form": "ORAL SOLUTION",
    "brand": "FINTEPLA 2.2 MG/ML ORAL SOLUTION",
    "route": "ORAL",
    "substance": "FENFLURAMINE"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "FIRAZYR 30 MG/3ML SOLUTION FOR INJECTION",
    "route": "SC",
    "substance": "ICATIBANT"
  },
  {
    "form": "POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "brand": "FIRMAGON 120 MG POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "route": "SC",
    "substance": "DEGARELIX (AS ACETATE)"
  },
  {
    "form": "POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "brand": "FIRMAGON 80 MG POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "route": "SC",
    "substance": "DEGARELIX (AS ACETATE)"
  },
  {
    "form": "CAPSULE",
    "brand": "FIXIT 150 MG CAPSULE",
    "route": "ORAL",
    "substance": "NIZATIDINE"
  },
  {
    "form": "CAPSULE",
    "brand": "FIXIT 300 MG CAPSULE",
    "route": "ORAL",
    "substance": "NIZATIDINE"
  },
  {
    "form": "TABLET",
    "brand": "FLAGYL 400 MG TABLET",
    "route": "ORAL",
    "substance": "METRONIDAZOLE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "FLAMOTAL 600 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "IBUPROFEN"
  },
  {
    "form": "EAR DROPS",
    "brand": "FLAVACO WITH HYDROCORTISONE   EAR DROPS",
    "route": "OTIC",
    "substance": "POLYMIXIN B SULFATE 0.10% + NEOMYCIN SULFATE 0.25% + AMINACRINE HCL 0.10% + BENZOCAINE 2% + HYDROCORTISONE 0.02%"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "FLAZOL 500 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "METRONIDAZOLE"
  },
  {
    "form": "GRANULES FOR ORAL SOLUTION",
    "brand": "FLECTOR EP 50 MG GRANULES FOR ORAL SOLUTION",
    "route": "ORAL",
    "substance": "DICLOFENAC SODIUM"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "FLEXALL ULTRA 500/500/72/72/1.164 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "METHYL SULFONYL METHANE + GLUCOSAMINE HYDROCHLORIDE + CALCIUM FRUCTOBORATE + CHONDROITIN SULFATE SODIUM + SODIUM HYALURONATE"
  },
  {
    "form": "PRESSURISED AEROSOL",
    "brand": "FLIXON 125 MCG PRESSURISED AEROSOL",
    "route": "INHALATION",
    "substance": "FLUTICASONE PROPIONATE"
  },
  {
    "form": "PRESSURISED AEROSOL",
    "brand": "FLIXON 50 MCG PRESSURISED AEROSOL",
    "route": "INHALATION",
    "substance": "FLUTICASONE PROPIONATE"
  },
  {
    "form": "INHALATION POWDER",
    "brand": "FLIXOTIDE DISKUS 100 MCG INHALATION POWDER",
    "route": "INHALATION",
    "substance": "FLUTICASONE PROPIONATE"
  },
  {
    "form": "INHALATION POWDER",
    "brand": "FLIXOTIDE DISKUS 250 MCG INHALATION POWDER",
    "route": "INHALATION",
    "substance": "FLUTICASONE PROPIONATE"
  },
  {
    "form": "PRESSURISED INHALATION, SUSPENSION",
    "brand": "FLIXOTIDE EVOHALER 125 MCG PRESSURISED INHALATION, SUSPENSION",
    "route": "INHALATION",
    "substance": "FLUTICASONE PROPIONATE"
  },
  {
    "form": "PRESSURISED INHALATION, SUSPENSION",
    "brand": "FLIXOTIDE EVOHALER 50 MCG PRESSURISED INHALATION, SUSPENSION",
    "route": "INHALATION",
    "substance": "FLUTICASONE PROPIONATE"
  },
  {
    "form": "NEBULISER SUSPENSION",
    "brand": "FLIXOTIDE NEBULES 0.5 MG/2ML NEBULISER SUSPENSION",
    "route": "INHALATION",
    "substance": "FLUTICASONE PROPIONATE"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "FLOMOZIL 0.1 MG/ML SOLUTION FOR INJECTION",
    "route": "IV",
    "substance": "FLUMAZENIL"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "FLORISTIL 250 MG/5ML SOLUTION FOR INJECTION",
    "route": "IM",
    "substance": "FULVESTRANT"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "FLOXACIN 500 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "CIPROFLOXACIN"
  },
  {
    "form": "ORAL SUSPENSION",
    "brand": "FLOXAGYL 125 MG/5ML ORAL SUSPENSION",
    "route": "ORAL",
    "substance": "METRONIDAZOLE BENZOATE"
  },
  {
    "form": "ORAL SUSPENSION",
    "brand": "FLOXAGYL 200 MG/5ML ORAL SUSPENSION",
    "route": "ORAL",
    "substance": "METRONIDAZOLE BENZOATE"
  },
  {
    "form": "CAPSULE",
    "brand": "FLOZAK 20 MG CAPSULE",
    "route": "ORAL",
    "substance": "FLUOXETINE HCL"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "FLUANXOL DEPOT 100 MG/ML SOLUTION FOR INJECTION",
    "route": "IM",
    "substance": "FLUPENTIXOL DECANOATE"
  },
  {
    "form": "EYE DROPS",
    "brand": "FLUCA 1/20 MG/ML EYE DROPS",
    "route": "OPHTHALMIC",
    "substance": "FLUOROMETHOLONE + SODIUM CROMOGLICATE"
  },
  {
    "form": "SOLUTION FOR INFUSION",
    "brand": "FLUCAND 2 MG/ML SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "FLUCONAZOLE"
  },
  {
    "form": "CAPSULE",
    "brand": "FLUCAP 75 MG CAPSULE",
    "route": "ORAL",
    "substance": "OSELTAMIVIR"
  },
  {
    "form": "CAPSULE",
    "brand": "FLUCAZOL 150 MG CAPSULE",
    "route": "ORAL",
    "substance": "FLUCONAZOLE"
  },
  {
    "form": "CAPSULE",
    "brand": "FLUCAZOL 50 MG CAPSULE",
    "route": "ORAL",
    "substance": "FLUCONAZOLE"
  },
  {
    "form": "CAPSULE",
    "brand": "FLUCORAL 150 MG CAPSULE",
    "route": "ORAL",
    "substance": "FLUCONAZOLE"
  },
  {
    "form": "SOLUTION FOR INFUSION",
    "brand": "FLUCO-SOL 2 MG/ML SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "FLUCONAZOLE"
  },
  {
    "form": "SYRUP",
    "brand": "FLUDREX 120/0.75/15 MG/5ML SYRUP",
    "route": "ORAL",
    "substance": "PARACETAMOL + CHLORPHENIRAMINE MALEATE + PSEUDOEPHEDRINE HCL"
  },
  {
    "form": "TABLET",
    "brand": "FLUDREX 400/3/32/30 MG TABLET",
    "route": "ORAL",
    "substance": "PARACETAMOL + CHLORPHENIRAMINE MALEATE + CAFFEINE ANHYDROUS+ PSEUDOEPHEDRINE HCL"
  },
  {
    "form": "CAPSULE",
    "brand": "FLUNAZOL 150 MG CAPSULE",
    "route": "ORAL",
    "substance": "FLUCONAZOLE"
  },
  {
    "form": "SOLUTION FOR INFUSION",
    "brand": "FLUSODEX 0.45/5.00 G/100ML SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "SODIUM CHLORIDE + ANHYDROUS GLUCOSE"
  },
  {
    "form": "NASAL SPRAY",
    "brand": "FLUSORT 50 MCG NASAL SPRAY",
    "route": "NASAL",
    "substance": "FLUTICASONE PROPIONATE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "FLUTAB 500/25/30 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "PARACETAMOL + DIPHENHYDRAMINE HCL + PSEUDOEPHEDRINE HCL"
  },
  {
    "form": "TABLET",
    "brand": "FLUTAB SINUS 500/30 MG TABLET",
    "route": "ORAL",
    "substance": "PARACETAMOL + PSEUDOEPHEDRINE HCL"
  },
  {
    "form": "PRESSURISED INHALATION, SUSPENSION",
    "brand": "FLUTIFORM 125/5 MCG PRESSURISED INHALATION, SUSPENSION",
    "route": "INHALATION",
    "substance": "FLUTICASONE PROPIONATE + FORMOTEROL FUMARATE DIHYDRATE"
  },
  {
    "form": "PRESSURISED INHALATION, SUSPENSION",
    "brand": "FLUTIFORM 250/10 MCG PRESSURISED INHALATION, SUSPENSION",
    "route": "INHALATION",
    "substance": "FLUTICASONE PROPIONATE + FORMOTEROL FUMARATE DIHYDRATE"
  },
  {
    "form": "PRESSURISED INHALATION, SUSPENSION",
    "brand": "FLUTIFORM 50/5 MCG PRESSURISED INHALATION, SUSPENSION",
    "route": "INHALATION",
    "substance": "FLUTICASONE PROPIONATE + FORMOTEROL FUMARATE DIHYDRATE"
  },
  {
    "form": "ORAL SOLUTION",
    "brand": "FLUXETYL 20 MG/5ML ORAL SOLUTION",
    "route": "ORAL",
    "substance": "FLUOXETINE HCL"
  },
  {
    "form": "CAPSULE",
    "brand": "FLUZYN-20 20 MG CAPSULE",
    "route": "ORAL",
    "substance": "FLUOXETINE HCL"
  },
  {
    "form": "TABLET",
    "brand": "FOLIC ACID 1 MG TABLET",
    "route": "ORAL",
    "substance": "FOLIC ACID"
  },
  {
    "form": "TABLET",
    "brand": "FOLIC ACID 5 MG TABLET",
    "route": "ORAL",
    "substance": "FOLIC ACID"
  },
  {
    "form": "CAPSULE",
    "brand": "FOLICRON 150/0.5 MG CAPSULE",
    "route": "ORAL",
    "substance": "FERROUS SULFATE 150MG + FOLIC ACID 500MCG"
  },
  {
    "form": "TABLET",
    "brand": "FOLICUM 5 MG TABLET",
    "route": "ORAL",
    "substance": "FOLIC ACID"
  },
  {
    "form": "TABLET",
    "brand": "FOLITAB 1 MG TABLET",
    "route": "ORAL",
    "substance": "FOLIC ACID"
  },
  {
    "form": "ORAL SOLUTION",
    "brand": "FOLITAB 2.5MG MG/5ML ORAL SOLUTION",
    "route": "ORAL",
    "substance": "FOLIC ACID"
  },
  {
    "form": "TABLET",
    "brand": "FOLITAB 5 MG TABLET",
    "route": "ORAL",
    "substance": "FOLIC ACID"
  },
  {
    "form": "EXTENDED RELEASE TABLET",
    "brand": "FORMIT XR 500 MG EXTENDED RELEASE TABLET",
    "route": "ORAL",
    "substance": "METFORMIN HCL"
  },
  {
    "form": "SOLUTION FOR INJECTION IN PRE-FILLED PEN",
    "brand": "FORTEO 20 MCG/80MCL SOLUTION FOR INJECTION IN PRE-FILLED PEN",
    "route": "SC",
    "substance": "TERIPARATIDE"
  },
  {
    "form": "POWDER FOR SOLUTION FOR INJECTION",
    "brand": "FORTUM 1 G POWDER FOR SOLUTION FOR INJECTION",
    "route": "IV/IM",
    "substance": "CEFTAZIDIME (FOR PENTAHYDRATE)"
  },
  {
    "form": "OPHTHALMIC SOLUTION",
    "brand": "FORTYMOX 5 MG/ML OPHTHALMIC SOLUTION",
    "route": "OPHTHALMIC",
    "substance": "MOXIFLOXACIN HCL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "FORXIGA 10 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "DAPAGLIFLOZIN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "FORXIGA 5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "DAPAGLIFLOZIN"
  },
  {
    "form": "TABLET",
    "brand": "FOSAMAX  70 MG TABLET",
    "route": "ORAL",
    "substance": "ALENDRONIC ACID"
  },
  {
    "form": "TABLET",
    "brand": "FOSAVANCE   TABLET",
    "route": "ORAL",
    "substance": "ALENDRONIC ACID (70 MG) + CHOLECALCIFEROL (5600 IU)"
  },
  {
    "form": "GRANULES FOR ORAL SOLUTION",
    "brand": "FOSFOLAG 3 G GRANULES FOR ORAL SOLUTION",
    "route": "ORAL",
    "substance": "FOSFOMYCIN TROMETAMOL"
  },
  {
    "form": "PRESSURISED INHALATION, SOLUTION",
    "brand": "FOSTER 100/6 MCG PRESSURISED INHALATION, SOLUTION",
    "route": "INHALATION",
    "substance": "BECLOMETHASONE DIPROPIONATE ANHYDROUS +FORMOTEROL FUMARATE DIHYDRATE"
  },
  {
    "form": "INHALATION POWDER",
    "brand": "FOSTER NEXTHALER 100/6 MCG INHALATION POWDER",
    "route": "INHALATION",
    "substance": "BECLOMETHASONE DIPROPIONATE ANHYDROUS + FORMOTEROL FUMARATE DIHYDRATE"
  },
  {
    "form": "POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "brand": "FOSTIMON 150 IU POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "route": "IM/SC",
    "substance": "UROFOLLITROPIN"
  },
  {
    "form": "POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "brand": "FOSTIMON 75 IU POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "route": "IM/SC",
    "substance": "UROFOLLITROPIN"
  },
  {
    "form": "HARD CAPSULES",
    "brand": "FRUZAQLA 1 MG HARD CAPSULES",
    "route": "ORAL",
    "substance": "FRUQUINTINIB"
  },
  {
    "form": "HARD CAPSULES",
    "brand": "FRUZAQLA 5 MG HARD CAPSULES",
    "route": "ORAL",
    "substance": "FRUQUINTINIB"
  },
  {
    "form": "CREAM",
    "brand": "FUCICORT 0.1/2 %W/W CREAM",
    "route": "TOPICAL",
    "substance": "BETAMETHASONE + FUSIDIC ACID"
  },
  {
    "form": "CREAM",
    "brand": "FUCIDIN 2 % CREAM",
    "route": "TOPICAL",
    "substance": "FUSIDIC ACID"
  },
  {
    "form": "OINTMENT",
    "brand": "FUCIDIN 2 % OINTMENT",
    "route": "TOPICAL",
    "substance": "SODIUM FUSIDATE"
  },
  {
    "form": "CREAM",
    "brand": "FUCIDIN H 20/10 MG/G CREAM",
    "route": "TOPICAL",
    "substance": "FUSIDIC ACID + HYDROCORTISONE ACETATE"
  },
  {
    "form": "VISCOUS EYE DROPS",
    "brand": "FUCITHALMIC 10 MG/G VISCOUS EYE DROPS",
    "route": "OPTHALMIC",
    "substance": "FUSIDIC ACID"
  },
  {
    "form": "CREAM",
    "brand": "FUDION 2 % CREAM",
    "route": "TOPICAL",
    "substance": "FUSIDIC ACID"
  },
  {
    "form": "SOLUTION FOR INJECTION IN PRE-FILLED SYRINGE",
    "brand": "FULPHILA 6 MG/0.6ML SOLUTION FOR INJECTION IN PRE-FILLED SYRINGE",
    "route": "SC",
    "substance": "PEGFILGRASTIM"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "FULVESTRANT 250 MG/5ML SOLUTION FOR INJECTION",
    "route": "IM",
    "substance": "FULVESTRANT"
  },
  {
    "form": "TABLET",
    "brand": "FURAZOL 250/200 MG TABLET",
    "route": "ORAL",
    "substance": "DILOXANIDE FUROATE + METRONIDAZOLE"
  },
  {
    "form": "CREAM",
    "brand": "FUSIBACT 2 % CREAM",
    "route": "TOPICAL",
    "substance": "FUSIDIC ACID"
  },
  {
    "form": "OINTMENT",
    "brand": "FUSIBACT 2 % OINTMENT",
    "route": "TOPICAL",
    "substance": "SODIUM FUSIDATE"
  },
  {
    "form": "CREAM",
    "brand": "FUSIBACT-B 0.1/2 % CREAM",
    "route": "TOPICAL",
    "substance": "BETAMETHASONE VALERATE + FUSIDIC ACID"
  },
  {
    "form": "CREAM",
    "brand": "FUSIDERM 2 % W/W CREAM",
    "route": "TOPICAL",
    "substance": "FUSIDIC ACID"
  },
  {
    "form": "OINTMENT",
    "brand": "FUSIDERM 2 % W/W OINTMENT",
    "route": "TOPICAL",
    "substance": "SODIUM FUSIDATE"
  },
  {
    "form": "TABLET",
    "brand": "FUSIX 40 MG TABLET",
    "route": "ORAL",
    "substance": "FUROSEMIDE"
  },
  {
    "form": "CREAM",
    "brand": "FUSIZONE 2/0.1 % CREAM",
    "route": "TOPICAL",
    "substance": "FUSIDIC ACID + BETAMETHASONE VALERATE"
  },
  {
    "form": "OINTMENT",
    "brand": "FUSIZONE-F 2 % OINTMENT",
    "route": "TOPICAL",
    "substance": "SODIUM FUSIDATE"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "FUXRAN 250 MG/5ML SOLUTION FOR INJECTION",
    "route": "IM",
    "substance": "FULVESTRANT"
  },
  {
    "form": "EFFERVESCENT GRANULES",
    "brand": "FYBOGEL ORANGE 3.5 G EFFERVESCENT GRANULES",
    "route": "ORAL",
    "substance": "ISPAGHULA HUSKS"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "FYCOMPA 10 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "PERAMPANEL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "FYCOMPA 12 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "PERAMPANEL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "FYCOMPA 2 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "PERAMPANEL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "FYCOMPA 4 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "PERAMPANEL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "FYCOMPA 6 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "PERAMPANEL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "FYCOMPA 8 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "PERAMPANEL"
  },
  {
    "form": "CAPSULE",
    "brand": "GABEX 150 MG CAPSULE",
    "route": "ORAL",
    "substance": "PREGABALIN"
  },
  {
    "form": "CAPSULE",
    "brand": "GABEX 75 MG CAPSULE",
    "route": "ORAL",
    "substance": "PREGABALIN"
  },
  {
    "form": "SUPPOSITORY",
    "brand": "GACET 125 125 MG SUPPOSITORY",
    "route": "RECTAL",
    "substance": "PARACETAMOL"
  },
  {
    "form": "SUPPOSITORY",
    "brand": "GACET 250 250 MG SUPPOSITORY",
    "route": "RECTAL",
    "substance": "PARACETAMOL"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "GADOVIST 1 MMOL/ML SOLUTION FOR INJECTION",
    "route": "IV",
    "substance": "GADOBUTROL"
  },
  {
    "form": "TABLET",
    "brand": "GALLSTO 250 MG TABLET",
    "route": "ORAL",
    "substance": "URSODIOL"
  },
  {
    "form": "SOLUTION FOR INJECTION IN PRE-FILLED SYRINGE",
    "brand": "GALTIPEX 40 MG/ML SOLUTION FOR INJECTION IN PRE-FILLED SYRINGE",
    "route": "SC",
    "substance": "GLATIRAMER ACETATE"
  },
  {
    "form": "TABLET",
    "brand": "GALVUS 50 MG TABLET",
    "route": "ORAL",
    "substance": "VILDAGLIPTIN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "GALVUSMET 1000/50 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "METFORMIN HCL + VILDAGLIPTIN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "GALVUSMET 500/50 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "METFORMIN HCL + VILDAGLIPTIN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "GALVUSMET 850/50 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "METFORMIN HCL + VILDAGLIPTIN"
  },
  {
    "form": "CREAM",
    "brand": "GAMAVATE 0.05 % W/W CREAM",
    "route": "TOPICAL",
    "substance": "CLOBETASOL PROPIONATE"
  },
  {
    "form": "OINTMENT",
    "brand": "GAMAVATE 0.05 % W/W OINTMENT",
    "route": "TOPICAL",
    "substance": "CLOBETASOL PROPIONATE"
  },
  {
    "form": "PROLONGED RELEASE FILM COATED TABLET",
    "brand": "GAMCET 0.4 MG PROLONGED RELEASE FILM COATED TABLET",
    "route": "ORAL",
    "substance": "TAMSULOSIN HCL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "GANATON 50 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ITOPRIDE HCL"
  },
  {
    "form": "EYE DROPS SOLUTION",
    "brand": "GANFORT 0.3/5 MG/ML EYE DROPS SOLUTION",
    "route": "OPHTHALMIC",
    "substance": "BIMATOPROST + TIMOLOL MALEATE"
  },
  {
    "form": "SUSPENSION FOR INJECTION IN PRE-FILLED SYRINGE",
    "brand": "GARDASIL 9   SUSPENSION FOR INJECTION IN PRE-FILLED SYRINGE",
    "route": "IM",
    "substance": "TYPE 6 L1 PROTEIN 30MCG/0.5ML + TYPE 11 L1 PROTEIN 40MCG/0.5ML + TYPE 16 L1 PROTEIN 60MCG/0.5ML + TYPE 18 L1 PROTEIN 40MCG/0.5ML + TYPE 31 L1 PROTEIN 20MCG/0.5ML + TYPE 33 L1 PROTEIN 20MCG/0.5ML + TYPE 45 L1 PROTEIN 20MCG/0.5ML + TYPE 52 L1 PROTEIN 20MCG/0.5ML + TYPE 58 L1 PROTEIN 20MCG/0.5ML"
  },
  {
    "form": "GASTRO RESISTANT CAPSULE",
    "brand": "GASEC 20 MG GASTRO RESISTANT CAPSULE",
    "route": "ORAL",
    "substance": "OMEPRAZOLE"
  },
  {
    "form": "GASTRO RESISTANT CAPSULE",
    "brand": "GASEC 40 MG GASTRO RESISTANT CAPSULE",
    "route": "ORAL",
    "substance": "OMEPRAZOLE"
  },
  {
    "form": "CHEWABLE TABLET",
    "brand": "GASTREX 42 MG CHEWABLE TABLET",
    "route": "ORAL",
    "substance": "SIMETHICONE"
  },
  {
    "form": "TABLET",
    "brand": "GASTROFAIT 1 G TABLET",
    "route": "ORAL",
    "substance": "SUCRALFATE"
  },
  {
    "form": "ORAL SUSPENSION",
    "brand": "GASTROMOTIL 5 MG/5ML ORAL SUSPENSION",
    "route": "ORAL",
    "substance": "DOMPERIDONE"
  },
  {
    "form": "CAPSULE",
    "brand": "GASTROZOLE PLUS 20/1100 MG CAPSULE",
    "route": "ORAL",
    "substance": "OMEPRAZOLE + SODIUM BICARBONATE"
  },
  {
    "form": "CAPSULE",
    "brand": "GASTROZOLE PLUS 40/1100 MG CAPSULE",
    "route": "ORAL",
    "substance": "OMEPRAZOLE + SODIUM BICARBONATE"
  },
  {
    "form": "ORAL SUSPENSION",
    "brand": "GASVIN 500 +267 +160 MG/10 ML ORAL SUSPENSION",
    "route": "ORAL",
    "substance": "SODIUM ALGINATE + SODIUM BICARBONATE + CALCIUM CARBONATE"
  },
  {
    "form": "ORAL SUSPENSION",
    "brand": "GASVIN DUO  500/213/325 MG/10ML ORAL SUSPENSION",
    "route": "ORAL",
    "substance": "SODIUM ALGINATE + SODIUM BICARBONATE + CALCIUM CARBONATE"
  },
  {
    "form": "ORAL SUSPENSION",
    "brand": "GAVISCON ADVANCE 1000/200 MG/10ML ORAL SUSPENSION",
    "route": "ORAL",
    "substance": "SODIUM ALGINATE + POTASSIUM BICARBONATE"
  },
  {
    "form": "ORAL SUSPENSION",
    "brand": "GAVISCON ADVANCE PEPPERMINT 1000/200 MG/10ML ORAL SUSPENSION",
    "route": "ORAL",
    "substance": "SODIUM ALGINATE + POTASSIUM BICARBONATE"
  },
  {
    "form": "CHEWABLE TABLET",
    "brand": "GAVISCON DOUBLE ACTION 187.5/250/106.5 MG CHEWABLE TABLET",
    "route": "ORAL",
    "substance": "CALCIUM CARBONATE + SODIUM ALGINATE + SODIUM BICARBONATE"
  },
  {
    "form": "CHEWABLE TABLET",
    "brand": "GAVISCON DOUBLE ACTION 187.5/250/106.5 MG CHEWABLE TABLET",
    "route": "ORAL",
    "substance": "CALCIUM CARBONATE + SODIUM ALGINATE + SODIUM HYDROGEN CARBONATE"
  },
  {
    "form": "ORAL SUSPENSION",
    "brand": "GAVISCON DOUBLE ACTION LIQUID 325/500/213 MG/10ML ORAL SUSPENSION",
    "route": "ORAL",
    "substance": "CALCIUM CARBONATE + SODIUM ALGINATE + SODIUM HYDROGEN CARBONATE"
  },
  {
    "form": "ORAL SUSPENSION",
    "brand": "GAVISCON DOUBLE ACTION LIQUID SACHETS 500/213/325 MG/10ML ORAL SUSPENSION",
    "route": "ORAL",
    "substance": "SODIUM ALGINATE + SODIUM BICARBONATE + CALCIUM CARBONATE"
  },
  {
    "form": "ORAL SUSPENSION",
    "brand": "GAVISCON DOUBLE ACTION LIQUID SUSPENSION MIXED BERRIES  500/213/325 MG/10ML ORAL SUSPENSION",
    "route": "ORAL",
    "substance": "SODIUM ALGINATE + SODIUM BICARBONATE + CALCIUM CARBONATE"
  },
  {
    "form": "ORAL SUSPENSION",
    "brand": "GAVISCON DOUBLE ACTION MINT LIQUID 500/213/325 MG/10ML ORAL SUSPENSION",
    "route": "ORAL",
    "substance": "SODIUM ALGINATE + SODIUM BICARBONATE + CALCIUM CARBONATE"
  },
  {
    "form": "CHEWABLE TABLET",
    "brand": "GAVISCON EXTRA STRENGTH PEPPERMINT 160/500/267 MG CHEWABLE TABLET",
    "route": "ORAL",
    "substance": "CALCIUM CARBONATE + SODIUM ALGINATE + SODIUM BICARBONATE"
  },
  {
    "form": "ORAL SUSPENSION",
    "brand": "GAVISCON ORIGINAL ANISEED 160/500/267 MG/10ML ORAL SUSPENSION",
    "route": "ORAL",
    "substance": "CALCIUM CARBONATE + SODIUM ALGINATE + SODIUM BICARBONATE"
  },
  {
    "form": "ORAL SUSPENSION",
    "brand": "GAVISCON PEPPERMINT LIQUID 250/133.5/80 MG/5ML ORAL SUSPENSION",
    "route": "ORAL",
    "substance": "250MG SODIUM ALGINATE + 133.5MG SODIUM BICARBONATE +  80MG CALCIUM CARBONATE"
  },
  {
    "form": "CONCENTRATE FOR SOLUTION FOR INFUSION",
    "brand": "GAZYVA 1000 MG/40ML CONCENTRATE FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "OBINUTUZUMAB"
  },
  {
    "form": "SOLUTION FOR INFUSION",
    "brand": "GELASPAN 4% 40 MG/ML SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "SUCCINYLATED GELATIN + SODIUM CHLORIDE + POTASSIUM CHLORIDE + CALCIUM CHLORIDE DIHYDRATE + MAGNESIUM CHLORIDE HEXAHYDRATE + SODIUM ACETATE TRIHYDRATE"
  },
  {
    "form": "SOLUTION FOR INFUSION",
    "brand": "GELOFUSINE 40MG/ML SOLUTION FOR INFUSION 40 MG/ML SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "SUCCINYLATED GELATIN + SODIUM CHLORIDE"
  },
  {
    "form": "POWDER FOR SOLUTION FOR INFUSION",
    "brand": "GEMCITABINA GLENMARK 1 G POWDER FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "GEMCITABINE HCL"
  },
  {
    "form": "POWDER FOR SOLUTION FOR INFUSION",
    "brand": "GEMCITABINA GLENMARK 200 MG POWDER FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "GEMCITABINE HCL"
  },
  {
    "form": "CONCENTRATE FOR SOLUTION FOR INFUSION",
    "brand": "GEMCITABINE KOANAA 1 G/26.3ML CONCENTRATE FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "GEMCITABINE HCL"
  },
  {
    "form": "CONCENTRATE FOR SOLUTION FOR INFUSION",
    "brand": "GEMCITABINE KOANAA 2 G/52.6ML CONCENTRATE FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "GEMCITABINE HCL"
  },
  {
    "form": "CONCENTRATE FOR SOLUTION FOR INFUSION",
    "brand": "GEMCITABINE KOANAA 200 MG/5.26ML CONCENTRATE FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "GEMCITABINE HCL"
  },
  {
    "form": "POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "brand": "GENOTROPIN 12 MG  POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "route": "SC",
    "substance": "SOMATROPIN"
  },
  {
    "form": "POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "brand": "GENOTROPIN 5.3 MG  POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "route": "SC",
    "substance": "SOMATROPIN RECOMBINANT"
  },
  {
    "form": "POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "brand": "GENOTROPIN GOQUICK 12 MG POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "route": "SC",
    "substance": "SOMATROPIN"
  },
  {
    "form": "POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "brand": "GENOTROPIN GOQUICK 5.3 MG POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "route": "SC",
    "substance": "SOMATROPIN"
  },
  {
    "form": "EYE OINTMENT",
    "brand": "GENTACIN 0.3 % EYE OINTMENT",
    "route": "OPHTHALMIC",
    "substance": "GENTAMICIN SULFATE"
  },
  {
    "form": "EYE/EAR DROPS",
    "brand": "GENTACIN 0.3 % EYE/EAR DROPS",
    "route": "OTIC/OPHTHALMIC",
    "substance": "GENTAMICIN SULFATE"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "GENTAM 20 MG/2ML SOLUTION FOR INJECTION",
    "route": "IV/IM",
    "substance": "GENTAMICIN SULFATE"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "GENTAM 80 MG/2ML SOLUTION FOR INJECTION",
    "route": "IV/IM",
    "substance": "GENTAMICIN SULFATE"
  },
  {
    "form": "VAGINAL SUPPOSITORIES",
    "brand": "GESTOPHIL 400 MG VAGINAL SUPPOSITORIES",
    "route": "VAGINAL",
    "substance": "PROGESTERONE"
  },
  {
    "form": "CAPSULE",
    "brand": "GILENYA 0.5 MG CAPSULE",
    "route": "ORAL",
    "substance": "FINGOLIMOD HCL"
  },
  {
    "form": "CAPSULE",
    "brand": "GINCOSAN 100/60 MG CAPSULE",
    "route": "ORAL",
    "substance": "PANAX GINSENG DRY EXTRACT G115 + GINGKO BILOBA DRY EXTRACT GK501"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "GIZLAN 150 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "IRBESARTAN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "GIZLAN 300 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "IRBESARTAN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "GIZLAN PLUS 150/12.5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "IRBESARTAN + HYDROCHLOROTHIAZIDE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "GIZLAN PLUS 300/12.5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "IRBESARTAN + HYDROCHLOROTHIAZIDE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "GIZLAN PLUS 300/25 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "IRBESARTAN + HYDROCHLOROTHIAZIDE"
  },
  {
    "form": "TABLET",
    "brand": "GLACERA 15 MG TABLET",
    "route": "ORAL",
    "substance": "PIOGLITAZONE HCL"
  },
  {
    "form": "TABLET",
    "brand": "GLACERA 30 MG TABLET",
    "route": "ORAL",
    "substance": "PIOGLITAZONE HCL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "GLADIUS  10 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "MEMANTINE HYDROCHLORIDE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "GLADIUS  20 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "MEMANTINE HYDROCHLORIDE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "GLANDY 30 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "CINACALCET HYDROCHLORIDE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "GLANDY 60 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "CINACALCET HYDROCHLORIDE"
  },
  {
    "form": "TABLET",
    "brand": "GLAZE 80 MG TABLET",
    "route": "ORAL",
    "substance": "GLICLAZIDE"
  },
  {
    "form": "TABLET",
    "brand": "GLENCET 5 MG TABLET",
    "route": "ORAL",
    "substance": "LEVOCETIRIZINE DIHYDROCHLORIDE"
  },
  {
    "form": "TABLET",
    "brand": "GLENDES 5 MG TABLET",
    "route": "ORAL",
    "substance": "DESLORATADINE"
  },
  {
    "form": "TABLET",
    "brand": "GLEPTAL 50 MG TABLET",
    "route": "ORAL",
    "substance": "VILDAGLIPTIN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "GLEPTAL PLUS 1000/50 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "METFORMIN HCL + VILDAGLIPTIN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "GLEPTAL PLUS 850/50 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "METFORMIN HCL + VILDAGLIPTIN"
  },
  {
    "form": "TABLET",
    "brand": "GLIM 1 MG TABLET",
    "route": "ORAL",
    "substance": "GLIMEPIRIDE"
  },
  {
    "form": "TABLET",
    "brand": "GLIM 2 MG TABLET",
    "route": "ORAL",
    "substance": "GLIMEPIRIDE"
  },
  {
    "form": "TABLET",
    "brand": "GLIM 3 MG TABLET",
    "route": "ORAL",
    "substance": "GLIMEPIRIDE"
  },
  {
    "form": "TABLET",
    "brand": "GLIM 4 MG TABLET",
    "route": "ORAL",
    "substance": "GLIMEPIRIDE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "GLIMERYL M 2/500 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "GLIMEPIRIDE + METFORMIN HCL"
  },
  {
    "form": "TABLET",
    "brand": "GLIPOM 5 MG TABLET",
    "route": "ORAL",
    "substance": "GLIPIZIDE"
  },
  {
    "form": "TABLET",
    "brand": "GLIPTUS 50 MG TABLET",
    "route": "ORAL",
    "substance": "VILDAGLIPTIN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "GLIVEC 100 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "IMATINIB MESYLATE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "GLIVEC 400 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "IMATINIB MESYLATE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "GLOCLAV 1 G FILM COATED TABLET",
    "route": "ORAL",
    "substance": "AMOXICILLIN + CLAVULANIC ACID"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "GLOCLAV 375 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "AMOXICILLIN + CLAVULANIC ACID"
  },
  {
    "form": "POWDER FOR ORAL SUSPENSION",
    "brand": "GLOCLAV 457 MG/5ML POWDER FOR ORAL SUSPENSION",
    "route": "ORAL",
    "substance": "AMOXICILLIN + CLAVULANIC ACID"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "GLOCLAV 625 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "AMOXICILLIN + CLAVULANIC ACID"
  },
  {
    "form": "FILM-COATED TABLET",
    "brand": "GLOJOY 30 MG FILM-COATED TABLET",
    "route": "ORAL",
    "substance": "DAPOXETINE HCL"
  },
  {
    "form": "FILM-COATED TABLET",
    "brand": "GLOJOY 60 MG FILM-COATED TABLET",
    "route": "ORAL",
    "substance": "DAPOXETINE HCL"
  },
  {
    "form": "POWDER FOR ORAL SUSPENSION",
    "brand": "GLOMOX 125 MG/5ML POWDER FOR ORAL SUSPENSION",
    "route": "ORAL",
    "substance": "AMOXICILLIN"
  },
  {
    "form": "POWDER FOR ORAL SUSPENSION",
    "brand": "GLOMOX 250 MG/5ML POWDER FOR ORAL SUSPENSION",
    "route": "ORAL",
    "substance": "AMOXICILLIN"
  },
  {
    "form": "CAPSULE",
    "brand": "GLOMOX 500 MG CAPSULE",
    "route": "ORAL",
    "substance": "AMOXICILLIN"
  },
  {
    "form": "FILM-COATED TABLET",
    "brand": "GLONZA 10 MG FILM-COATED TABLET",
    "route": "ORAL",
    "substance": "EMPAGLIFLOZIN"
  },
  {
    "form": "FILM-COATED TABLET",
    "brand": "GLONZA 25 MG FILM-COATED TABLET",
    "route": "ORAL",
    "substance": "EMPAGLIFLOZIN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "GLOSOL 10 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "SOLIFENACIN SUCCINATE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "GLOSOL 5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "SOLIFENACIN SUCCINATE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "GLOVADIP 5/160 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "AMLODIPINE BESYLATE + VALSARTAN"
  },
  {
    "form": "CAPSULE",
    "brand": "GLOXIB 200 MG CAPSULE",
    "route": "ORAL",
    "substance": "CELECOXIB"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "GLOZAL 5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "LEVOCETIRIZINE DIHYDROCHLORIDE"
  },
  {
    "form": "CAPSULE",
    "brand": "GLOZIMAX 250 MG CAPSULE",
    "route": "ORAL",
    "substance": "AZITHROMYCIN"
  },
  {
    "form": "POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "brand": "GLUCAGEN HYPOKIT 1 MG POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "route": "IV/IM/SC",
    "substance": "GLUCAGON"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "GLUCOPHAGE 1000 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "METFORMIN HCL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "GLUCOPHAGE 500 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "METFORMIN HCL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "GLUCOPHAGE 850 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "METFORMIN HCL"
  },
  {
    "form": "PROLONGED RELEASE TABLET",
    "brand": "GLUCOPHAGE XR 1000 MG PROLONGED RELEASE TABLET",
    "route": "ORAL",
    "substance": "METFORMIN HCL"
  },
  {
    "form": "PROLONGED RELEASE TABLET",
    "brand": "GLUCOPHAGE XR 500 MG PROLONGED RELEASE TABLET",
    "route": "ORAL",
    "substance": "METFORMIN HCL"
  },
  {
    "form": "PROLONGED RELEASE TABLET",
    "brand": "GLUCOPHAGE XR 750 MG PROLONGED RELEASE TABLET",
    "route": "ORAL",
    "substance": "METFORMIN HCL"
  },
  {
    "form": "SOLUTION FOR INFUSION",
    "brand": "GLUCOSE 10 % SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "GLUCOSE MONOHYDRATE"
  },
  {
    "form": "SOLUTION FOR INFUSION",
    "brand": "GLUCOSE 5 % W/V SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "GLUCOSE MONOHYDRATE"
  },
  {
    "form": "SOLUTION FOR INFUSION",
    "brand": "GLUCOSE INTRAVENOUS INFUSION BP - 5D 5 G/100ML SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "ANHYDROUS GLUCOSE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "GLUCOVANCE 1000/5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "METFORMIN HCL + GLIBENCLAMIDE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "GLUCOVANCE 500/2.5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "METFORMIN HCL + GLIBENCLAMIDE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "GLUCOVANCE 500/5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "METFORMIN HCL + GLIBENCLAMIDE"
  },
  {
    "form": "PROLONGED-RELEASE TABLET",
    "brand": "GLUVENTA PR 1000 1000 MG PROLONGED-RELEASE TABLET",
    "route": "ORAL",
    "substance": "METFORMIN"
  },
  {
    "form": "PROLONGED-RELEASE TABLET",
    "brand": "GLUVENTA PR 500 500 MG PROLONGED-RELEASE TABLET",
    "route": "ORAL",
    "substance": "METFORMIN"
  },
  {
    "form": "PROLONGED-RELEASE TABLET",
    "brand": "GLUVENTA PR 750 750 MG PROLONGED-RELEASE TABLET",
    "route": "ORAL",
    "substance": "METFORMIN"
  },
  {
    "form": "SUPPOSITORY",
    "brand": "GLYCILAX FOR ADULTS 1 G SUPPOSITORY",
    "route": "RECTAL",
    "substance": "GLYCEROL"
  },
  {
    "form": "SUPPOSITORY",
    "brand": "GLYCILAX FOR CHILDREN 750 MG SUPPOSITORY",
    "route": "RECTAL",
    "substance": "GLYCEROL"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "GLYCOPYRRONIUM BROMIDE 200 MCG/ML SOLUTION FOR INJECTION",
    "route": "IV/IM",
    "substance": "GLYCOPYRRONIUM BROMIDE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "GLYMET 500 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "METFORMIN HCL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "GLYMET 850 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "METFORMIN HCL"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "GLYPRESSIN 0.1 MG/ML SOLUTION FOR INJECTION",
    "route": "IV",
    "substance": "TERLIPRESSIN ACETATE"
  },
  {
    "form": "TABLET",
    "brand": "GLYPRIDE 1 MG TABLET",
    "route": "ORAL",
    "substance": "GLIMEPIRIDE"
  },
  {
    "form": "TABLET",
    "brand": "GLYPRIDE 2 MG TABLET",
    "route": "ORAL",
    "substance": "GLIMEPIRIDE"
  },
  {
    "form": "TABLET",
    "brand": "GLYPRIDE 3 MG TABLET",
    "route": "ORAL",
    "substance": "GLIMEPIRIDE"
  },
  {
    "form": "TABLET",
    "brand": "GLYPRIDE 4 MG TABLET",
    "route": "ORAL",
    "substance": "GLIMEPIRIDE"
  },
  {
    "form": "HARD CAPSULE",
    "brand": "GOLIMARA 0.5 MG HARD CAPSULE",
    "route": "ORAL",
    "substance": "FINGOLIMOD"
  },
  {
    "form": "SOLUTION FOR INJECTION IN PRE-FILLED PEN",
    "brand": "GONAL-F 300 IU/0.48ML SOLUTION FOR INJECTION IN PRE-FILLED PEN",
    "route": "SC",
    "substance": "FOLLITROPIN ALFA"
  },
  {
    "form": "SOLUTION FOR INJECTION IN PRE-FILLED PEN",
    "brand": "GONAL-F 450 IU/0.72ML SOLUTION FOR INJECTION IN PRE-FILLED PEN",
    "route": "SC",
    "substance": "FOLLITROPIN ALFA"
  },
  {
    "form": "POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "brand": "GONAL-F 75 IU POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "route": "SC",
    "substance": "FOLLITROPIN ALFA"
  },
  {
    "form": "SOLUTION FOR INJECTION IN PRE-FILLED PEN",
    "brand": "GONAL-F 900 IU/1.44ML SOLUTION FOR INJECTION IN PRE-FILLED PEN",
    "route": "SC",
    "substance": "FOLLITROPIN ALFA"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "GONAPEPTYL 0.1 MG/ML SOLUTION FOR INJECTION",
    "route": "SC",
    "substance": "TRIPTORELIN ACETATE"
  },
  {
    "form": "POWDER AND SOLVENT FOR SUSPENSION FOR INJECTION",
    "brand": "GONAPEPTYL CR 3.75 MG POWDER AND SOLVENT FOR SUSPENSION FOR INJECTION",
    "route": "IM/SC",
    "substance": "TRIPTORELIN"
  },
  {
    "form": "GASTRO RESISTANT TABLET",
    "brand": "GORDEX MUPS 20 MG GASTRO RESISTANT TABLET",
    "route": "ORAL",
    "substance": "ESOMEPRAZOLE"
  },
  {
    "form": "GASTRO RESISTANT TABLET",
    "brand": "GORDEX MUPS 40 MG GASTRO RESISTANT TABLET",
    "route": "ORAL",
    "substance": "ESOMEPRAZOLE"
  },
  {
    "form": "TABLET",
    "brand": "G-PRIDE 1 MG TABLET",
    "route": "ORAL",
    "substance": "GLIMEPIRIDE"
  },
  {
    "form": "TABLET",
    "brand": "G-PRIDE 2 MG TABLET",
    "route": "ORAL",
    "substance": "GLIMEPIRIDE"
  },
  {
    "form": "TABLET",
    "brand": "G-PRIDE 3 MG TABLET",
    "route": "ORAL",
    "substance": "GLIMEPIRIDE"
  },
  {
    "form": "TABLET",
    "brand": "G-PRIDE 4 MG TABLET",
    "route": "ORAL",
    "substance": "GLIMEPIRIDE"
  },
  {
    "form": "TABLET",
    "brand": "GRACIAL   TABLET",
    "route": "ORAL",
    "substance": "DESOGESTREL 0.025MG & 0.125MG + ETHINYLESTRADIOL 0.040MG & 0.030MG"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "GRASUSTEK 6 MG/0.6ML SOLUTION FOR INJECTION",
    "route": "SC",
    "substance": "PEGFILGRASTIM"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "GRIPDI 10 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "DAPAGLIFLOZIN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "GRIPDI 5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "DAPAGLIFLOZIN"
  },
  {
    "form": "ORAL SOLUTION",
    "brand": "GUPISONE 15 MG/5ML ORAL SOLUTION",
    "route": "ORAL",
    "substance": "PREDNISOLONE"
  },
  {
    "form": "TABLET",
    "brand": "GUPISONE 20 MG TABLET",
    "route": "ORAL",
    "substance": "PREDNISOLONE"
  },
  {
    "form": "TABLET",
    "brand": "GUPISONE 5 MG TABLET",
    "route": "ORAL",
    "substance": "PREDNISOLONE"
  },
  {
    "form": "SUPPOSITORY",
    "brand": "GVSOFT 2 2 G SUPPOSITORY",
    "route": "RECTAL",
    "substance": "GLYCEROL"
  },
  {
    "form": "SUPPOSITORY",
    "brand": "GVSOFT 4 4 G SUPPOSITORY",
    "route": "RECTAL",
    "substance": "GLYCEROL"
  },
  {
    "form": "CREAM",
    "brand": "G-WARTS 5 %W/W CREAM",
    "route": "TOPICAL",
    "substance": "IMIQUIMODE"
  },
  {
    "form": "COATED TABLET",
    "brand": "GYNERA 0.03/0.075 MG COATED TABLET",
    "route": "ORAL",
    "substance": "ETHINYLESTRADIOL + GESTODENE"
  },
  {
    "form": "OVULES",
    "brand": "GYNO-CANDIZOL 200 MG OVULES",
    "route": "VAGINAL",
    "substance": "MICONAZOLE NITRATE"
  },
  {
    "form": "OVULES",
    "brand": "GYNO-CANDIZOL 400 MG OVULES",
    "route": "VAGINAL",
    "substance": "MICONAZOLE NITRATE"
  },
  {
    "form": "VAGINAL CREAM",
    "brand": "GYNO-DAKTARIN 2 % VAGINAL CREAM",
    "route": "VAGINAL",
    "substance": "MICONAZOLE NITRATE"
  },
  {
    "form": "POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "brand": "GYNOGEN HP 150 IU POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "route": "IM/SC",
    "substance": "MENOTROPHIN HP"
  },
  {
    "form": "POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "brand": "GYNOGEN HP 75 IU POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "route": "IM/SC",
    "substance": "MENOTROPHIN HP"
  },
  {
    "form": "CREAM",
    "brand": "GYNO-MIKOZAL 2 % CREAM",
    "route": "VAGINAL",
    "substance": "MICONAZOLE NITRATE"
  },
  {
    "form": "OVULES",
    "brand": "GYNO-MIKOZAL 200 MG OVULES",
    "route": "VAGINAL",
    "substance": "MICONAZOLE NITRATE"
  },
  {
    "form": "OVULES",
    "brand": "GYNO-MIKOZAL 400 MG OVULES",
    "route": "VAGINAL",
    "substance": "MICONAZOLE NITRATE"
  },
  {
    "form": "POWDER AND SOLVENT FOR SUSPENSION FOR INJECTION",
    "brand": "HAEMOPHILUS INFLUENZAE TYPE B CONJUGATE VACCINE   POWDER AND SOLVENT FOR SUSPENSION FOR INJECTION",
    "route": "IM",
    "substance": "PURIFIED CAPSULAR POLYSACCHARIDE (PRP) 10MCG + TETANUS TOXOID 19 TO 33MCG"
  },
  {
    "form": "SUPPOSITORY",
    "brand": "HAEMOPROCT 400/40 MG SUPPOSITORY",
    "route": "RECTAL",
    "substance": "TRIBENOSIDE + LIDOCAINE HCL"
  },
  {
    "form": "CREAM",
    "brand": "HAEMOPROCT 5/2 G/100G CREAM",
    "route": "TOPICAL",
    "substance": "TRIBENOSIDE + LIDOCAINE HCL"
  },
  {
    "form": "GEL",
    "brand": "HAIRGAINE 2 % GEL",
    "route": "TOPICAL",
    "substance": "MINOXIDIL"
  },
  {
    "form": "TOPICAL SOLUTION",
    "brand": "HAIRGAINE FOR MEN 5 % TOPICAL SOLUTION",
    "route": "TOPICAL",
    "substance": "MINOXIDIL"
  },
  {
    "form": "TOPICAL SOLUTION",
    "brand": "HAIRGAINE FOR WOMEN 2 % TOPICAL SOLUTION",
    "route": "TOPICAL",
    "substance": "MINOXIDIL"
  },
  {
    "form": "CUTANEOUS SOLUTION",
    "brand": "HAIRGROW 2 % CUTANEOUS SOLUTION",
    "route": "TOPICAL",
    "substance": "MINOXIDIL"
  },
  {
    "form": "CUTANEOUS SOLUTION",
    "brand": "HAIRGROW 5 % CUTANEOUS SOLUTION",
    "route": "TOPICAL",
    "substance": "MINOXIDIL"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "HALAVEN 0.44 MG/ML SOLUTION FOR INJECTION",
    "route": "IV",
    "substance": "ERIBULIN MESYLATE"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "HALOGOL 10 MG/2ML SOLUTION FOR INJECTION",
    "route": "IM",
    "substance": "HALOPERIDOL"
  },
  {
    "form": "INHALATION SOLUTION",
    "brand": "HALURAN   INHALATION SOLUTION",
    "route": "INHALATION",
    "substance": "SEVOFLURANE"
  },
  {
    "form": "SUSPENSION FOR INJECTION",
    "brand": "HAVRIX 1440 ADULT 1440 ELISA UNITS SUSPENSION FOR INJECTION",
    "route": "IM",
    "substance": "HEPATITIS A VIRUS ANTIGEN"
  },
  {
    "form": "SUSPENSION FOR INJECTION IN PRE-FILLED SYRINGE",
    "brand": "HAVRIX 720 JUNIOR MONO DOSE VACCINE 720 ELISA UNITS SUSPENSION FOR INJECTION IN PRE-FILLED SYRINGE",
    "route": "IM",
    "substance": "HEPATITIS A VIRUS ANTIGEN"
  },
  {
    "form": "SUSPENSION FOR INJECTION",
    "brand": "HAVRIX ADULT 1440 VACCINE 1440 ELISA UNITS SUSPENSION FOR INJECTION",
    "route": "IM",
    "substance": "HEPATITIS A VIRUS ANTIGEN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "HCQS 200 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "HYDROXYCHLOROQUINE SULFATE"
  },
  {
    "form": "SYRUP",
    "brand": "HEDELIX 0.8 G/100 ML SYRUP",
    "route": "ORAL",
    "substance": "DRIED IVY LEAF EXTRACT"
  },
  {
    "form": "SYRUP",
    "brand": "HEDRALIX 3.5 MG/5ML SYRUP",
    "route": "ORAL",
    "substance": "DRIED IVY LEAF EXTRACT"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "HEMADID 200 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "DRIED FERROUS SULFATE"
  },
  {
    "form": "SYRUP",
    "brand": "HEMAMAX 50 MG/5ML SYRUP",
    "route": "ORAL",
    "substance": "IRON (III) HYDROXIDE POLYMALTOSE COMPLEX"
  },
  {
    "form": "CHEWABLE TABLET",
    "brand": "HEMAMAX-F 100/0.35 MG CHEWABLE TABLET",
    "route": "ORAL",
    "substance": "IRON (III) HYDROXIDE POLYMALTOSE COMPLEX + FOLIC ACID"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "HEMLIBRA 105 MG/0.7ML SOLUTION FOR INJECTION",
    "route": "SC",
    "substance": "EMICIZUMAB"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "HEMLIBRA 150 MG/ML SOLUTION FOR INJECTION",
    "route": "SC",
    "substance": "EMICIZUMAB"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "HEMLIBRA 30 MG/ML SOLUTION FOR INJECTION",
    "route": "SC",
    "substance": "EMICIZUMAB"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "HEMLIBRA 60 MG/0.4ML SOLUTION FOR INJECTION",
    "route": "SC",
    "substance": "EMICIZUMAB"
  },
  {
    "form": "SOLUTION FOR HAEMODIALYSIS/HAEMOFILTRATION",
    "brand": "HEMOSOL B0   SOLUTION FOR HAEMODIALYSIS/HAEMOFILTRATION",
    "route": "IV",
    "substance": "CALCIUM CHLORIDE DIHYDRATE 5.15MG + MAGNESIUM CHLORIDE HEXAHYDRATE 2.03MG + (S)-LACTIC ACID 5.4MG + SODIUM CHLORIDE 6.45MG + SODIUM HYDROGEN CARBONATE 3.09MG"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "HENASEN 500 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "DIOSMIN + HESPERIDIN"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "HEPAREL TM 100 IU SOLUTION FOR INJECTION",
    "route": "IM",
    "substance": "HEPATITIS B IMMUNOGLOBULIN"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "HEPAREL TM 200 IU SOLUTION FOR INJECTION",
    "route": "IM",
    "substance": "HEPATITIS B IMMUNOGLOBULIN"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "HEPARIN INJECTION BP 5000 IU/ML SOLUTION FOR INJECTION",
    "route": "IV/SC",
    "substance": "HEPARIN SODIUM"
  },
  {
    "form": "SOLUTION FOR INJECTION/INFUSION",
    "brand": "HEPARIN SODIUM 5000 IU/ML SOLUTION FOR INJECTION/INFUSION",
    "route": "IV/SC",
    "substance": "HEPARIN SODIUM"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "HEPARINOL 1000 IU/ML SOLUTION FOR INJECTION",
    "route": "IV/SC",
    "substance": "HEPARIN SODIUM"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "HEPARINOL 5000 IU/ML SOLUTION FOR INJECTION",
    "route": "IV/SC",
    "substance": "HEPARIN SODIUM"
  },
  {
    "form": "SUSPENSION FOR INJECTION",
    "brand": "HEPATITIS B VACCINE (RDNA) ADULT 20 MCG/ML SUSPENSION FOR INJECTION",
    "route": "IM",
    "substance": "PURIFIED HEPATITIS B SURFACE ANTIGEN"
  },
  {
    "form": "SUSPENSION FOR INJECTION",
    "brand": "HEPATITIS B VACCINE (RDNA) PAEDIATRIC  10 MCG/0.5ML SUSPENSION FOR INJECTION",
    "route": "IM",
    "substance": "PURIFIED HEPATITIS B SURFACE ANTIGEN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "HEPAVIR 0.5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ENTECAVIR MONOHYDRATE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "HEPAVIR 1 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ENTECAVIR MONOHYDRATE"
  },
  {
    "form": "POWDER FOR CONCENTRATE FOR SOLUTION FOR INFUSION",
    "brand": "HERCEPTIN 150 MG POWDER FOR CONCENTRATE FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "TRASTUZUMAB"
  },
  {
    "form": "POWDER FOR CONCENTRATE FOR SOLUTION FOR INFUSION",
    "brand": "HERCEPTIN 440 MG POWDER FOR CONCENTRATE FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "TRASTUZUMAB"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "HERCEPTIN 600 MG/5ML SOLUTION FOR INJECTION",
    "route": "SC",
    "substance": "TRASTUZUMAB"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "HEROCAN 0.5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "VARENICLINE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "HEROCAN 1 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "VARENICLINE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "HEROX 20 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "TADALAFIL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "HEROX 5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "TADALAFIL"
  },
  {
    "form": "POWDER FOR CONCENTRATE FOR SOLUTION FOR INFUSION",
    "brand": "HERZUMA 150 MG POWDER FOR CONCENTRATE FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "TRASTUZUMAB"
  },
  {
    "form": "POWDER FOR CONCENTRATE FOR SOLUTION FOR INFUSION",
    "brand": "HERZUMA 440 MG POWDER FOR CONCENTRATE FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "TRASTUZUMAB"
  },
  {
    "form": "SUSPENSION FOR INJECTION",
    "brand": "HEXASIIL 0.5 ML SUSPENSION FOR INJECTION",
    "route": "IM",
    "substance": "DIPHTHERIA TOXOID ≥ 30IU, TETANUS TOXOID ≥40IU, B. PERTUSSIS (WHOLE CELL) ≥4IU, HBS AG (RDNA) 15MCG, POLIOVIRUS (INACTIVATED): TYPE 1 (MAHONEY) 40DU, TYPE 2 (MEF-1) 8DU, TYPE 3 (SAUKETT) 32DU, HAEMOPHILUS INFLUENZAE TYPE B POLYSACCHARIDE 10 MCG, CONJUGATED TO TETANUS PROTEIN (CARRIER PROTEIN) 19 TO 33 MCG"
  },
  {
    "form": "SUSPENSION FOR INJECTION",
    "brand": "HEXAXIM   SUSPENSION FOR INJECTION",
    "route": "IM",
    "substance": "INACTIVATED POLIOVIRUS (TYPE 1 (MAHONEY) 29D + TYPE 2 (MEF-1) 7D + TYPE 3 (SAUKETT) 26D) + HEPATITIS B SURFACE ANTIGEN 10MCG + DIPHTHERIA TOXOID NLT 20IU + TETANUS TOXOID NLT 40IU + BORDETELLA PERTUSSIS ANTIGENS (PERTUSSIS TOXOID & FILAMENTOUS HAEMAGGLUTININ ) 25MCG + HAEMOPHILUS INFLUENZAE TYPE B POLYSACCHARIDE (POLYRIBOSYLRIBITOL PHOSPHATE) 12MCG CONJUGATED TO TETANUS PROTEIN (22-36MCG)."
  },
  {
    "form": "SUSPENSION FOR INJECTION",
    "brand": "HEXAXIM   SUSPENSION FOR INJECTION",
    "route": "IM",
    "substance": "INACTIVATED POLIOVIRUS (TYPE 1 (MAHONEY) 40D + TYPE 2 (MEF-1) 8D + TYPE 3 (SAUKETT) 32D) + HEPATITIS B SURFACE ANTIGEN 10MCG + DIPHTHERIA TOXOID NLT 20IU + TETANUS TOXOID NLT 40IU + BORDETELLA PERTUSSIS ANTIGENS (PERTUSSIS TOXOID 25MCG & FILAMENTOUS HAEMAGGLUTININ  25MCG) + HAEMOPHILUS INFLUENZAE TYPE B POLYSACCHARIDE (POLYRIBOSYLRIBITOL PHOSPHATE) 12MCG CONJUGATED TO TETANUS PROTEIN (22-36MCG)."
  },
  {
    "form": "SOFT GELATIN CAPSULE",
    "brand": "HI DEE 10000 IU SOFT GELATIN CAPSULE",
    "route": "ORAL",
    "substance": "COLECALCIFEROL"
  },
  {
    "form": "ORAL DROPS",
    "brand": "HI DEE 2000 IU ORAL DROPS",
    "route": "ORAL",
    "substance": "CHOLECALCIFEROL (VITAMIN D3)"
  },
  {
    "form": "SOFT GELATIN CAPSULE",
    "brand": "HI DEE 2000 IU SOFT GELATIN CAPSULE",
    "route": "ORAL",
    "substance": "COLECALCIFEROL"
  },
  {
    "form": "SOFT GELATIN CAPSULE",
    "brand": "HI DEE 5000 IU SOFT GELATIN CAPSULE",
    "route": "ORAL",
    "substance": "COLECALCIFEROL"
  },
  {
    "form": "SOFT GELATIN CAPSULE",
    "brand": "HI DEE 50000 IU SOFT GELATIN CAPSULE",
    "route": "ORAL",
    "substance": "COLECALCIFEROL"
  },
  {
    "form": "SOLUTION FOR INJECTION IN PRE-FILLED SYRINGE",
    "brand": "HIBOR 10000 IU/0.4ML SOLUTION FOR INJECTION IN PRE-FILLED SYRINGE",
    "route": "SC",
    "substance": "BEMIPARIN SODIUM"
  },
  {
    "form": "SOLUTION FOR INJECTION IN PRE-FILLED SYRINGE",
    "brand": "HIBOR 2500 IU/0.2ML SOLUTION FOR INJECTION IN PRE-FILLED SYRINGE",
    "route": "SC",
    "substance": "BEMIPARIN SODIUM"
  },
  {
    "form": "SOLUTION FOR INJECTION IN PRE-FILLED SYRINGE",
    "brand": "HIBOR 3500 IU/0.2ML SOLUTION FOR INJECTION IN PRE-FILLED SYRINGE",
    "route": "SC",
    "substance": "BEMIPARIN SODIUM"
  },
  {
    "form": "SOLUTION FOR INJECTION IN PRE-FILLED SYRINGE",
    "brand": "HIBOR 5000 IU/0.2ML SOLUTION FOR INJECTION IN PRE-FILLED SYRINGE",
    "route": "SC",
    "substance": "BEMIPARIN SODIUM"
  },
  {
    "form": "SOLUTION FOR INJECTION IN PRE-FILLED SYRINGE",
    "brand": "HIBOR 7500 IU/0.3ML SOLUTION FOR INJECTION IN PRE-FILLED SYRINGE",
    "route": "SC",
    "substance": "BEMIPARIN SODIUM"
  },
  {
    "form": "CAPSULE",
    "brand": "HIDRASEC 100 MG CAPSULE",
    "route": "ORAL",
    "substance": "RACECADOTRIL"
  },
  {
    "form": "GRANULES FOR ORAL SUSPENSION",
    "brand": "HIDRASEC CHILDREN 30 MG GRANULES FOR ORAL SUSPENSION",
    "route": "ORAL",
    "substance": "RACECADOTRIL"
  },
  {
    "form": "GRANULES FOR ORAL SUSPENSION",
    "brand": "HIDRASEC INFANTS 10 MG GRANULES FOR ORAL SUSPENSION",
    "route": "ORAL",
    "substance": "RACECADOTRIL"
  },
  {
    "form": "POWDER FOR INJECTION",
    "brand": "HIKMA CEFAZOLIN 1000 MG POWDER FOR INJECTION",
    "route": "IV",
    "substance": "CEFAZOLINE SODIUM"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "HIKMA HEPARIN 5000 IU/ML SOLUTION FOR INJECTION",
    "route": "IV/SC",
    "substance": "HEPARIN SODIUM"
  },
  {
    "form": "CUTANEOUS FOAM",
    "brand": "HILKOTA 50+500 MCG/G CUTANEOUS FOAM",
    "route": "TOPICAL",
    "substance": "CALCIPOTRIOL MONOHYDFRATE , BETAMETHASONE DIPROPIONATE"
  },
  {
    "form": "CREAM",
    "brand": "HI-QUIN 2 % CREAM",
    "route": "TOPICAL",
    "substance": "HYDROQUINONE"
  },
  {
    "form": "CREAM",
    "brand": "HI-QUIN 4 % CREAM",
    "route": "TOPICAL",
    "substance": "HYDROQUINONE"
  },
  {
    "form": "CREAM",
    "brand": "HIRUDOID 0.3 G/100G CREAM",
    "route": "TOPICAL",
    "substance": "MUCOPOLYSACCHARIDE POLYSULFATE"
  },
  {
    "form": "GEL",
    "brand": "HIRUDOID 300 MG/100G GEL",
    "route": "TOPICAL",
    "substance": "MUCOPOLYSACCHARIDE POLYSULFATE"
  },
  {
    "form": "SYRUP",
    "brand": "HISTACARE 0.5 MG/ML SYRUP",
    "route": "ORAL",
    "substance": "DESLORATADINE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "HISTACARE 5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "DESLORATADINE"
  },
  {
    "form": "TOPICAL SOLUTION",
    "brand": "HISTAFEN 2 % TOPICAL SOLUTION",
    "route": "TOPICAL",
    "substance": "DIPHENHYDRAMINE HCL"
  },
  {
    "form": "SYRUP",
    "brand": "HISTALOC 5 MG/5ML SYRUP",
    "route": "ORAL",
    "substance": "PROMETHAZINE HCL"
  },
  {
    "form": "SYRUP",
    "brand": "HISTAN 2 MG/5ML SYRUP",
    "route": "ORAL",
    "substance": "CHLORPHENIRAMINE MALEATE"
  },
  {
    "form": "TABLET",
    "brand": "HISTAN 4 MG TABLET",
    "route": "ORAL",
    "substance": "CHLORPHENIRAMINE MALEATE"
  },
  {
    "form": "TABLET",
    "brand": "HISTAZIN 25 MG TABLET",
    "route": "ORAL",
    "substance": "PROMETHAZINE HCL"
  },
  {
    "form": "SYRUP",
    "brand": "HISTAZIN 5 MG/5ML SYRUP",
    "route": "ORAL",
    "substance": "PROMETHAZINE HCL"
  },
  {
    "form": "SYRUP",
    "brand": "HISTOP 2 MG/5ML SYRUP",
    "route": "ORAL",
    "substance": "CHLORPHENIRAMINE MALEATE"
  },
  {
    "form": "TABLET",
    "brand": "HISTOP 4 MG TABLET",
    "route": "ORAL",
    "substance": "CHLORPHENIRAMINE MALEATE"
  },
  {
    "form": "TABLET",
    "brand": "HITEN 4 MG TABLET",
    "route": "ORAL",
    "substance": "PERINDOPRIL TERT-BUTYLAMINE"
  },
  {
    "form": "TABLET",
    "brand": "HITEN 8 MG TABLET",
    "route": "ORAL",
    "substance": "PERINDOPRIL TERT-BUTYLAMINE"
  },
  {
    "form": "SOLUTION FOR INJECTION IN PRE-FILLED SYRINGE",
    "brand": "HULIO 20 MG/0.4ML SOLUTION FOR INJECTION IN PRE-FILLED SYRINGE",
    "route": "SC",
    "substance": "ADALIMUMAB"
  },
  {
    "form": "SOLUTION FOR INJECTION IN PRE-FILLED PEN",
    "brand": "HULIO 40 MG/0.8ML SOLUTION FOR INJECTION IN PRE-FILLED PEN",
    "route": "SC",
    "substance": "ADALIMUMAB"
  },
  {
    "form": "SOLUTION FOR INJECTION IN PRE-FILLED SYRINGE",
    "brand": "HULIO 40 MG/0.8ML SOLUTION FOR INJECTION IN PRE-FILLED SYRINGE",
    "route": "SC",
    "substance": "ADALIMUMAB"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "HUMALOG KWIKPEN 100 U/ML SOLUTION FOR INJECTION",
    "route": "SC",
    "substance": "INSULIN LISPRO"
  },
  {
    "form": "SUSPENSION FOR INJECTION",
    "brand": "HUMALOG MIX 25 KWIKPEN 100 U/ML SUSPENSION FOR INJECTION",
    "route": "SC",
    "substance": "INSULIN LISPRO (25% INSULIN LISPRO AND 75% INSULIN LISPRO PROTAMINE SUSPENSION(RDNA ORIGIN))"
  },
  {
    "form": "SUSPENSION FOR INJECTION",
    "brand": "HUMALOG MIX 50 KWIKPEN 100 U/ML SUSPENSION FOR INJECTION",
    "route": "SC",
    "substance": "INSULIN LISPRO (50% INSULIN LISPRO AND 50% INSULIN LISPRO PROTAMINE SUSPENSION(RDNA ORIGIN))"
  },
  {
    "form": "SOLUTION FOR INFUSION",
    "brand": "HUMAN ALBUMIN OCTAPHARMA 20 % SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "ALBUMIN + PROTEIN"
  },
  {
    "form": "SOLUTION FOR INFUSION",
    "brand": "HUMAN ALBUMIN TAKEDA 20 % SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "HUMAN ALBUMIN"
  },
  {
    "form": "SOLUTION FOR INFUSION",
    "brand": "HUMAN ALBUMIN TAKEDA 5 % SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "HUMAN ALBUMIN"
  },
  {
    "form": "SOLUTION FOR INJECTION IN PRE-FILLED SYRINGE",
    "brand": "HUMIRA 20 MG/0.2ML SOLUTION FOR INJECTION IN PRE-FILLED SYRINGE",
    "route": "SC",
    "substance": "ADALIMUMAB (CITRATE FREE)"
  },
  {
    "form": "SOLUTION FOR INJECTION IN PRE-FILLED PEN",
    "brand": "HUMIRA 40 MG/0.4ML SOLUTION FOR INJECTION IN PRE-FILLED PEN",
    "route": "SC",
    "substance": "ADALIMUMAB (CITRATE FREE)"
  },
  {
    "form": "SOLUTION FOR INJECTION IN PRE-FILLED SYRINGE",
    "brand": "HUMIRA 40 MG/0.4ML SOLUTION FOR INJECTION IN PRE-FILLED SYRINGE",
    "route": "SC",
    "substance": "ADALIMUMAB (CITRATE FREE)"
  },
  {
    "form": "SOLUTION FOR INJECTION IN PRE-FILLED PEN",
    "brand": "HUMIRA 80 MG/0.8ML SOLUTION FOR INJECTION IN PRE-FILLED PEN",
    "route": "SC",
    "substance": "ADALIMUMAB (CITRATE FREE)"
  },
  {
    "form": "POWDER FOR SOLUTION FOR INJECTION/INFUSION",
    "brand": "HYALASE 1500 IU POWDER FOR SOLUTION FOR INJECTION/INFUSION",
    "route": "IM/SC",
    "substance": "HYALURONIDASE"
  },
  {
    "form": "SOLUTION FOR INJECTION IN PRE-FILLED SYRINGE",
    "brand": "HYALGAN 20 MG/2ML SOLUTION FOR INJECTION IN PRE-FILLED SYRINGE",
    "route": "INTRA-ARTICULAR",
    "substance": "HYALURONIC ACID SODIUM SALT"
  },
  {
    "form": "SOLUTION FOR INJECTION IN PRE-FILLED SYRINGE",
    "brand": "HYALONE 60 MG/4ML SOLUTION FOR INJECTION IN PRE-FILLED SYRINGE",
    "route": "INTRA-ARTICULAR",
    "substance": "HYALURONIC ACID SODIUM SALT"
  },
  {
    "form": "POWDER FOR CONCENTRATE FOR SOLUTION FOR INFUSION",
    "brand": "HYCAMTIN 4 MG POWDER FOR CONCENTRATE FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "TOPOTECAN HCL"
  },
  {
    "form": "TABLET",
    "brand": "HYCOM 10 MG TABLET",
    "route": "ORAL",
    "substance": "HYOSCINE N BUTYLBROMIND"
  },
  {
    "form": "CUTANEOUS SOLUTION",
    "brand": "HYDREX SURGICAL SCRUB 4 % W/V CUTANEOUS SOLUTION",
    "route": "TOPICAL",
    "substance": "CHLORHEXIDINE GLUCONATE"
  },
  {
    "form": "CREAM",
    "brand": "HYDROCORT 1 % CREAM",
    "route": "TOPICAL",
    "substance": "HYDROCORTISONE ACETATE"
  },
  {
    "form": "POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "brand": "HYDROCORTISONE 100 MG POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "route": "IV/IM",
    "substance": "HYDROCORTISONE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "HYDROXYCHLOROQUINE SAJA 200 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "HYDROXYCHLOROQUINE SULFATE"
  },
  {
    "form": "EYE DROPS",
    "brand": "HYFRESH 0.2 % EYE DROPS",
    "route": "OPHTHALMIC",
    "substance": "HYALURONATE SODIUM"
  },
  {
    "form": "OPHTHALMIC GEL",
    "brand": "HYFRESH GEL 0.3 % OPHTHALMIC GEL",
    "route": "OPHTHALMIC",
    "substance": "SODIUM HYALURONATE"
  },
  {
    "form": "SYRUP",
    "brand": "HYOPAN 5 MG/5ML SYRUP",
    "route": "ORAL",
    "substance": "HYOSCINE-N-BUTYL BROMIDE"
  },
  {
    "form": "CAPSULE",
    "brand": "HYPOSEC 20 MG CAPSULE",
    "route": "ORAL",
    "substance": "OMEPRAZOLE"
  },
  {
    "form": "SOLUTION FOR INJECTION IN PRE-FILLED PEN",
    "brand": "HYRIMOZ 40 MG/0.4ML SOLUTION FOR INJECTION IN PRE-FILLED PEN",
    "route": "SC",
    "substance": "ADALIMUMAB"
  },
  {
    "form": "SOLUTION FOR INJECTION IN PRE-FILLED SYRINGE",
    "brand": "HYRIMOZ 40 MG/0.4ML SOLUTION FOR INJECTION IN PRE-FILLED SYRINGE",
    "route": "SC",
    "substance": "ADALIMUMAB"
  },
  {
    "form": "SOLUTION FOR INJECTION IN PRE-FILLED PEN",
    "brand": "HYRIMOZ 40 MG/0.8ML SOLUTION FOR INJECTION IN PRE-FILLED PEN",
    "route": "SC",
    "substance": "ADALIMUMAB"
  },
  {
    "form": "SOLUTION FOR INJECTION IN PRE-FILLED SYRINGE",
    "brand": "HYRIMOZ 40 MG/0.8ML SOLUTION FOR INJECTION IN PRE-FILLED SYRINGE",
    "route": "SC",
    "substance": "ADALIMUMAB"
  },
  {
    "form": "TABLET",
    "brand": "HYZAAR 50/12.5 MG TABLET",
    "route": "ORAL",
    "substance": "LOSARTAN POTASSIUM + HYDROCHLOROTHIAZIDE"
  },
  {
    "form": "PRESSURISED INHALATION, SOLUTION",
    "brand": "IBICAR 250 MCG/ACTUATION PRESSURISED INHALATION, SOLUTION",
    "route": "INHALATION",
    "substance": "BECLOMETASONE DIPROPIONATE"
  },
  {
    "form": "CAPSULE",
    "brand": "IBRANCE 100 MG CAPSULE",
    "route": "ORAL",
    "substance": "PALBOCICLIB"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "IBRANCE 100 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "PALBOCICLIB"
  },
  {
    "form": "CAPSULE",
    "brand": "IBRANCE 125 MG CAPSULE",
    "route": "ORAL",
    "substance": "PALBOCICLIB"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "IBRANCE 125 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "PALBOCICLIB"
  },
  {
    "form": "CAPSULE",
    "brand": "IBRANCE 75 MG CAPSULE",
    "route": "ORAL",
    "substance": "PALBOCICLIB"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "IBRANCE 75 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "PALBOCICLIB"
  },
  {
    "form": "ORAL SUSPENSION",
    "brand": "IBUGESIC 100 MG/5ML ORAL SUSPENSION",
    "route": "ORAL",
    "substance": "IBUPROFEN"
  },
  {
    "form": "ORAL SUSPENSION",
    "brand": "IBULIFE 100 MG/5ML ORAL SUSPENSION",
    "route": "ORAL",
    "substance": "IBUPROFEN"
  },
  {
    "form": "GEL",
    "brand": "IBUTOP 5 % GEL",
    "route": "TOPICAL",
    "substance": "IBUPROFEN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "ICLUSIG 15 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "PONATINIB"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "ICLUSIG 45 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "PONATINIB"
  },
  {
    "form": "POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "brand": "IDELVION 1000 IU POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "route": "IV",
    "substance": "ALBUTREPENONACOG ALFA"
  },
  {
    "form": "POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "brand": "IDELVION 2000 IU POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "route": "IV",
    "substance": "ALBUTREPENONACOG ALFA"
  },
  {
    "form": "POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "brand": "IDELVION 250 IU POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "route": "IV",
    "substance": "ALBUTREPENONACOG ALFA"
  },
  {
    "form": "POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "brand": "IDELVION 3500 IU POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "route": "IV",
    "substance": "ALBUTREPENONACOG ALFA"
  },
  {
    "form": "POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "brand": "IDELVION 500 IU POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "route": "IV",
    "substance": "ALBUTREPENONACOG ALFA"
  },
  {
    "form": "ORAL SUSPENSION",
    "brand": "IFEN 100 MG/5ML ORAL SUSPENSION",
    "route": "ORAL",
    "substance": "IBUPROFEN"
  },
  {
    "form": "SOLUTION FOR INFUSION",
    "brand": "IG VENA 10 G/200ML SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "HUMAN NORMAL IMMUNOGLOBULIN"
  },
  {
    "form": "SOLUTION FOR INFUSION",
    "brand": "IG VENA 2.5 G/50ML SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "HUMAN NORMAL IMMUNOGLOBULIN"
  },
  {
    "form": "SOLUTION FOR INFUSION",
    "brand": "IG VENA 5 G/100ML SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "HUMAN NORMAL IMMUNOGLOBULIN"
  },
  {
    "form": "POWDER FOR SOLUTION FOR INJECTION",
    "brand": "IKOTREF 100 MG POWDER FOR SOLUTION FOR INJECTION",
    "route": "IV/IM",
    "substance": "HYDROCORTISONE SODIUM SUCCINATE"
  },
  {
    "form": "POWDER FOR SOLUTION FOR INJECTION",
    "brand": "IKOTREF 250 MG POWDER FOR SOLUTION FOR INJECTION",
    "route": "IV/IM",
    "substance": "HYDROCORTISONE SODIUM SUCCINATE"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "ILARIS 150 MG/ML SOLUTION FOR INJECTION",
    "route": "SC",
    "substance": "CANAKINUMAB"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "ILUMYA 100 MG/ML SOLUTION FOR INJECTION",
    "route": "SC",
    "substance": "TILDRAKIZUMAB"
  },
  {
    "form": "INTRAVITREAL IMPLANT",
    "brand": "ILUVIEN 0.19 MG INTRAVITREAL IMPLANT",
    "route": "INTRAVITREAL",
    "substance": "FLUOCINOLONE ACETONIDE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "IMAREM 100 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "IMATINIB MESYLATE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "IMAREM 400 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "IMATINIB MESYLATE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "IMATINIB KOANAA 100 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "IMATINIB MESYLATE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "IMATINIB KOANAA 400 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "IMATINIB MESYLATE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "IMATINIB SPC 100 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "IMATINIB"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "IMATINIB SPC 400 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "IMATINIB"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "IMATOX 4 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ONDANSETRON HCL"
  },
  {
    "form": "SOLUTION FOR INJECTION/INFUSION",
    "brand": "IMATOX 4 MG/2ML SOLUTION FOR INJECTION/INFUSION",
    "route": "IV/IM",
    "substance": "ONDANSETRON"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "IMATOX 8 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ONDANSETRON"
  },
  {
    "form": "SOLUTION FOR INJECTION/INFUSION",
    "brand": "IMATOX 8 MG/4ML SOLUTION FOR INJECTION/INFUSION",
    "route": "IV/IM",
    "substance": "ONDANSETRON"
  },
  {
    "form": "EYE OINTMENT",
    "brand": "IMAVIR 3 % EYE OINTMENT",
    "route": "OPHTHALMIC",
    "substance": "ACYCLOVIR"
  },
  {
    "form": "CAPSULE",
    "brand": "IMBRUVICA 140 MG CAPSULE",
    "route": "ORAL",
    "substance": "IBRUTINIB"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "IMBRUVICA 140 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "IBRUTINIB"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "IMBRUVICA 420 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "IBRUTINIB"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "IMFINZI 120 MG/2.4ML SOLUTION FOR INJECTION",
    "route": "IV",
    "substance": "DURVALUMAB"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "IMFINZI 500 MG/10ML SOLUTION FOR INJECTION",
    "route": "IV",
    "substance": "DURVALUMAB"
  },
  {
    "form": "NASAL SPRAY",
    "brand": "IMIGRAN 10 MG NASAL SPRAY",
    "route": "NASAL",
    "substance": "SUMATRIPTAN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "IMIGRAN 100 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "SUMATRIPTAN SUCCINATE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "IMIGRAN 50 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "SUMATRIPTAN SUCCINATE"
  },
  {
    "form": "CONCENTRATE FOR SOLUTION FOR INFUSION",
    "brand": "IMJUDO 25 MG/1.25ML CONCENTRATE FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "TREMELIMUMAB"
  },
  {
    "form": "CONCENTRATE FOR SOLUTION FOR INFUSION",
    "brand": "IMJUDO 300 MG/15ML CONCENTRATE FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "TREMELIMUMAB"
  },
  {
    "form": "SOLUTION FOR INFUSION",
    "brand": "IMMUNOREL 2.5 G/50ML SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "HUMAN NORMAL IMMUNOGLOBULIN"
  },
  {
    "form": "SOLUTION FOR INFUSION",
    "brand": "IMMUNOREL 5 G/100ML SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "HUMAN NORMAL IMMUNOGLOBULIN"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "IMMUNORHO 300 MCG/2ML SOLUTION FOR INJECTION",
    "route": "IV/IM/SC/INTRATHECAL",
    "substance": "HUMAN ANTI-D IMMUNOGLOBULIN"
  },
  {
    "form": "CAPSULE",
    "brand": "IMNOVID 1 MG CAPSULE",
    "route": "ORAL",
    "substance": "POMALIDOMIDE"
  },
  {
    "form": "CAPSULE",
    "brand": "IMNOVID 2 MG CAPSULE",
    "route": "ORAL",
    "substance": "POMALIDOMIDE"
  },
  {
    "form": "CAPSULE",
    "brand": "IMNOVID 3 MG CAPSULE",
    "route": "ORAL",
    "substance": "POMALIDOMIDE"
  },
  {
    "form": "CAPSULE",
    "brand": "IMNOVID 4 MG CAPSULE",
    "route": "ORAL",
    "substance": "POMALIDOMIDE"
  },
  {
    "form": "CAPSULE",
    "brand": "IMODIUM 2 MG CAPSULE",
    "route": "ORAL",
    "substance": "LOPERAMIDE HCL"
  },
  {
    "form": "EYE DROPS",
    "brand": "IMOX 0.5 % EYE DROPS",
    "route": "OPHTHALMIC",
    "substance": "MOXIFLOXACIN HCL"
  },
  {
    "form": "IMPLANT",
    "brand": "IMPLANON NXT 68 MG IMPLANT",
    "route": "SC",
    "substance": "ETONOGESTREL"
  },
  {
    "form": "CAPSULE",
    "brand": "IMUPHEN 250 250 MG CAPSULE",
    "route": "ORAL",
    "substance": "MYCOPHENOLATE MOFETIL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "IMUPHEN 500 500 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "MYCOPHENOLATE MOFETIL"
  },
  {
    "form": "TABLET",
    "brand": "IMURAN 50 MG TABLET",
    "route": "ORAL",
    "substance": "AZATHIOPRINE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "INCRESYNC 25/15 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ALOGLIPTIN BENZOATE + PIOGLITAZONE HCL"
  },
  {
    "form": "TABLET",
    "brand": "INCRESYNC 25/30 MG TABLET",
    "route": "ORAL",
    "substance": "ALOGLIPTIN BENZOATE + PIOGLITAZONE HCL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "INDERAL 10 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "PROPRANOLOL HCL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "INDERAL 40 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "PROPRANOLOL HCL"
  },
  {
    "form": "TABLET",
    "brand": "INDICARDIN 10 MG TABLET",
    "route": "ORAL",
    "substance": "PROPRANOLOL HCL"
  },
  {
    "form": "TABLET",
    "brand": "INDICARDIN 40 MG TABLET",
    "route": "ORAL",
    "substance": "PROPRANOLOL HCL"
  },
  {
    "form": "SUPPOSITORY",
    "brand": "INDOCID 100 MG SUPPOSITORY",
    "route": "RECTAL",
    "substance": "INDOMETACIN"
  },
  {
    "form": "CAPSULE",
    "brand": "INDYLON 25 MG CAPSULE",
    "route": "ORAL",
    "substance": "INDOMETACIN"
  },
  {
    "form": "TABLET",
    "brand": "INEGY 10/20 MG TABLET",
    "route": "ORAL",
    "substance": "EZETIMIBE + SIMVASTATIN"
  },
  {
    "form": "TABLET",
    "brand": "INEGY 10/40 MG TABLET",
    "route": "ORAL",
    "substance": "EZETIMIBE + SIMVASTATIN"
  },
  {
    "form": "POWDER AND SUSPENSION FOR SUSPENSION FOR INJECTION",
    "brand": "INFANRIX HEXA   POWDER AND SUSPENSION FOR SUSPENSION FOR INJECTION",
    "route": "IM",
    "substance": "DIPTHERIA TOXOID NLT 30IU/0.5ML + TETANUS TOXOID NLT 40IU/0.5ML + PERTUSSIS TOXOID 25MCG/0.5ML + FILAMENTOUS HEMAGGLUTININ 25MCG/0.5ML + PERTACTIN 8MCG/0.5ML + R-DNA HEPATITIS B SURFACE ANTIGEN 10MCG/0.5ML + IPV TYPE 1 40DU/0.5ML + IPV TYPE 2 8DU/0.5ML + IPV TYPE 3 32DU/0.5ML + CONJUGATE OF H. INFLUENZAE TYPE B CAPSULAR POLYSACCHARIDE (PRP) AND TETANUS TOXOID + ADSORBED (PRP-T) 10MCG AND 20-40MCG/0.5ML"
  },
  {
    "form": "INTRATRACHEAL SUSPENSION",
    "brand": "INFASURF 35 MG/ML INTRATRACHEAL SUSPENSION",
    "route": "INTRATRACHEAL",
    "substance": "CALFACTANT"
  },
  {
    "form": "FILM-COATED TABLET",
    "brand": "INFAXA 10 MG FILM-COATED TABLET",
    "route": "ORAL",
    "substance": "RIVAROXABAN"
  },
  {
    "form": "FILM-COATED TABLET",
    "brand": "INFAXA 15 MG FILM-COATED TABLET",
    "route": "ORAL",
    "substance": "RIVAROXABAN"
  },
  {
    "form": "FILM-COATED TABLET",
    "brand": "INFAXA 2.5 MG FILM-COATED TABLET",
    "route": "ORAL",
    "substance": "RIVAROXABAN"
  },
  {
    "form": "FILM-COATED TABLET",
    "brand": "INFAXA 20 MG FILM-COATED TABLET",
    "route": "ORAL",
    "substance": "RIVAROXABAN"
  },
  {
    "form": "SUSPENSION FOR INJECTION",
    "brand": "INFLUVAC 15 MCG/0.5ML SUSPENSION FOR INJECTION",
    "route": "IM/SC",
    "substance": "INFLUENZA VIRUS SUBUNIT VACCINE (HAEMAGGLUTININ AND NEURAMINIDASE OF RECOMMENDED VIRUS\nSTRAINS)"
  },
  {
    "form": "SUSPENSION FOR INJECTION IN PRE-FILLED SYRINGE",
    "brand": "INFLUVAC TETRA   SUSPENSION FOR INJECTION IN PRE-FILLED SYRINGE",
    "route": "IM/SC",
    "substance": "INFLUENZA VIRUS SURFACE ANTIGENS (INACTIVATED) (HAEMAGGLUTININ AND NEURAMINIDASE) OF THE FOLLOWING STRAINS:\nA/BRISBANE/02/2018 (H1N1) PDM09-LIKE STRAIN (A/BRISBANE/02/2018, IVR-190) 15MCG HA/0.5ML + A/KANSAS/14/2017 (H3N2)-LIKE STRAIN  (A/KANSAS/14/2017, NYMC X-327) 15MCG HA/0.5ML + B/COLORADO/06/2017-LIKE STRAIN (B/MARYLAND/15/2016, NYMC BX-69A) 15MCG HA/0.5ML + B/PHUKET/3073/2013-LIKE STRAIN (B/PHUKET/3073/2013, WILD TYPE) 15MCG HA/0.5ML"
  },
  {
    "form": "INHALATION POWDER, HARD CAPSULE",
    "brand": "INHALEX 18 MCG INHALATION POWDER, HARD CAPSULE",
    "route": "ORAL",
    "substance": "TIOTROPIUM BROMIDE MONOHYDRATE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "INLYTA 1 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "AXITINIB"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "INLYTA 5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "AXITINIB"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "INSTGRA 50 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "DOLUTEGRAVIR SODIUM"
  },
  {
    "form": "SUSPENSION FOR INJECTION",
    "brand": "INSULATARD 100 IU/ML SUSPENSION FOR INJECTION",
    "route": "SC",
    "substance": "INSULIN HUMAN (RDNA)"
  },
  {
    "form": "SUSPENSION FOR INJECTION IN PRE-FILLED PEN",
    "brand": "INSUMIX 100 IU/ML SUSPENSION FOR INJECTION IN PRE-FILLED PEN",
    "route": "SC",
    "substance": "BIPHASIC INSULIN ASPART"
  },
  {
    "form": "SOLUTION FOR INJECTION IN PRE-FILLED PEN",
    "brand": "INSURAPID 100 IU/ML SOLUTION FOR INJECTION IN PRE-FILLED PEN",
    "route": "SC",
    "substance": "INSULIN ASPART"
  },
  {
    "form": "POWDER FOR CONCENTRATE FOR SOLUTION FOR INFUSION",
    "brand": "INVANZ 1 G POWDER FOR CONCENTRATE FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "ERTAPENEM"
  },
  {
    "form": "EXTENDED RELEASE TABLET",
    "brand": "INVEGA 3 MG EXTENDED RELEASE TABLET",
    "route": "ORAL",
    "substance": "PALIPERIDONE"
  },
  {
    "form": "EXTENDED RELEASE TABLET",
    "brand": "INVEGA 6 MG EXTENDED RELEASE TABLET",
    "route": "ORAL",
    "substance": "PALIPERIDONE"
  },
  {
    "form": "EXTENDED RELEASE TABLET",
    "brand": "INVEGA 9 MG EXTENDED RELEASE TABLET",
    "route": "ORAL",
    "substance": "PALIPERIDONE"
  },
  {
    "form": "SUSPENSION FOR INJECTION",
    "brand": "INVEGA SUSTENNA 100 MG SUSPENSION FOR INJECTION",
    "route": "IM",
    "substance": "PALIPERIDONE"
  },
  {
    "form": "SUSPENSION FOR INJECTION",
    "brand": "INVEGA SUSTENNA 150 MG SUSPENSION FOR INJECTION",
    "route": "IM",
    "substance": "PALIPERIDONE"
  },
  {
    "form": "SUSPENSION FOR INJECTION",
    "brand": "INVEGA SUSTENNA 50 MG SUSPENSION FOR INJECTION",
    "route": "IM",
    "substance": "PALIPERIDONE"
  },
  {
    "form": "SUSPENSION FOR INJECTION",
    "brand": "INVEGA SUSTENNA 75 MG SUSPENSION FOR INJECTION",
    "route": "IM",
    "substance": "PALIPERIDONE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "INVOKANA 100 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "CANAGLIFLOZIN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "INVOKANA 300 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "CANAGLIFLOZIN"
  },
  {
    "form": "EYE DROPS",
    "brand": "IPAT 0.1 % EYE DROPS",
    "route": "OPHTHALMIC",
    "substance": "OLOPATADINE HCL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "IPRAMAX 100 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "TOPIRAMATE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "IPRAMAX 25 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "TOPIRAMATE"
  },
  {
    "form": "ORAL SUSPENSION",
    "brand": "I-PROFEN 100 MG/5ML ORAL SUSPENSION",
    "route": "ORAL",
    "substance": "IBUPROFEN"
  },
  {
    "form": "TABLET",
    "brand": "I-PROFEN 400 MG TABLET",
    "route": "ORAL",
    "substance": "IBUPROFEN"
  },
  {
    "form": "FILM-COATED TABLET",
    "brand": "IQIRVO 80 MG FILM-COATED TABLET",
    "route": "ORAL",
    "substance": "ELAFIBRANOR"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "IRBEGEN 150 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "IRBESARTAN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "IRBEGEN 300 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "IRBESARTAN"
  },
  {
    "form": "CONCENTRATE FOR SOLUTION FOR INFUSION",
    "brand": "IRINOTECAN KOANAA 100 MG/5ML CONCENTRATE FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "IRINOTECAN HCL TRIHYDRATE"
  },
  {
    "form": "CONCENTRATE FOR SOLUTION FOR INFUSION",
    "brand": "IRINOTECAN KOANAA 40 MG/2ML CONCENTRATE FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "IRINOTECAN HCL TRIHYDRATE"
  },
  {
    "form": "SYRUP",
    "brand": "IRIS 0.5 MG/ML SYRUP",
    "route": "ORAL",
    "substance": "DESLORATADINE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "IRIS 5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "DESLORATADINE"
  },
  {
    "form": "SYRUP",
    "brand": "IROKID 50 MG/5ML SYRUP",
    "route": "ORAL",
    "substance": "IRON (III) HYDROXIDE POLYMALTOSE COMPLEX"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "IROREST 180 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "DEFERASIROX"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "IROREST 360 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "DEFERASIROX"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "IROREST 90 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "DEFERASIROX"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "ISENTRESS 400 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "RALTEGRAVIR"
  },
  {
    "form": "EXTENDED RELEASE CAPSULE",
    "brand": "ISKREETE 2 2 MG EXTENDED RELEASE CAPSULE",
    "route": "ORAL",
    "substance": "TOLTERODINE TARTRATE"
  },
  {
    "form": "MODIFIED RELEASE CAPSULE",
    "brand": "ISOBIDE  40 MG MODIFIED RELEASE CAPSULE",
    "route": "ORAL",
    "substance": "ISOSORBIDE DINITRATE"
  },
  {
    "form": "MODIFIED RELEASE CAPSULE",
    "brand": "ISOBIDE 20 MG MODIFIED RELEASE CAPSULE",
    "route": "ORAL",
    "substance": "ISOSORBIDE"
  },
  {
    "form": "PROLONGED RELEASE TABLET",
    "brand": "ISOPTIN SR 240 MG PROLONGED RELEASE TABLET",
    "route": "ORAL",
    "substance": "VERAPAMIL HCL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "ISTURISA 1 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "OSILODROSTAT PHOSPHATE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "ISTURISA 10 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "OSILODROSTAT PHOSPHATE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "ISTURISA 5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "OSILODROSTAT PHOSPHATE"
  },
  {
    "form": "FILM-COATED TABLET",
    "brand": "ITOVEBI 3 MG FILM-COATED TABLET",
    "route": "ORAL",
    "substance": "INAVOLISIB"
  },
  {
    "form": "FILM-COATED TABLET",
    "brand": "ITOVEBI 9 MG FILM-COATED TABLET",
    "route": "ORAL",
    "substance": "INAVOLISIB"
  },
  {
    "form": "CAPSULE",
    "brand": "ITRAZOL 100 MG CAPSULE",
    "route": "ORAL",
    "substance": "ITRACONAZOLE"
  },
  {
    "form": "SYRUP",
    "brand": "IVYLIN 35 MG/5ML SYRUP",
    "route": "ORAL",
    "substance": "DRIED IVY LEAF EXTRACT"
  },
  {
    "form": "SYRUP",
    "brand": "IVYTUS SYRUP 35 MG/5ML SYRUP",
    "route": "ORAL",
    "substance": "IVY LEAF DRIED EXTRACT"
  },
  {
    "form": "LYOPHILIZED CONCENTRATE FOR INJECTION",
    "brand": "IXIFI  100 MG/VIAL LYOPHILIZED CONCENTRATE FOR INJECTION",
    "route": "IV",
    "substance": "INFLIXIMAB"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "JADENU 180 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "DEFERASIROX"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "JADENU 360 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "DEFERASIROX"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "JADENU 90 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "DEFERASIROX"
  },
  {
    "form": "TABLET",
    "brand": "JAKAVI 15 MG TABLET",
    "route": "ORAL",
    "substance": "RUXOLITINIB PHOSPHATE"
  },
  {
    "form": "TABLET",
    "brand": "JAKAVI 20 MG TABLET",
    "route": "ORAL",
    "substance": "RUXOLITINIB PHOSPHATE"
  },
  {
    "form": "TABLET",
    "brand": "JAKAVI 5 MG TABLET",
    "route": "ORAL",
    "substance": "RUXOLITINIB PHOSPHATE"
  },
  {
    "form": "POWDER FOR ORAL SUSPENSION",
    "brand": "JAMP- CHOLESTYRAMINE  4 G POWDER FOR ORAL SUSPENSION",
    "route": "ORAL",
    "substance": "CHOLESTYRAMINE RESIN"
  },
  {
    "form": "TABLET",
    "brand": "JAMP METOPROLOL-L 50 MG TABLET",
    "route": "ORAL",
    "substance": "METOPROLOL TARTRATE"
  },
  {
    "form": "TABLET",
    "brand": "JANUMET 1000/50 MG TABLET",
    "route": "ORAL",
    "substance": "METFORMIN HCL + SITAGLIPTIN"
  },
  {
    "form": "TABLET",
    "brand": "JANUMET 500/50 MG TABLET",
    "route": "ORAL",
    "substance": "METFORMIN HCL + SITAGLIPTIN"
  },
  {
    "form": "EXTENDED RELEASE TABLET",
    "brand": "JANUMET XR 100/1000 MG EXTENDED RELEASE TABLET",
    "route": "ORAL",
    "substance": "SITAGLIPTIN PHOSPHATE + METFORMIN HCL"
  },
  {
    "form": "EXTENDED RELEASE TABLET",
    "brand": "JANUMET XR 50/1000 MG EXTENDED RELEASE TABLET",
    "route": "ORAL",
    "substance": "SITAGLIPTIN PHOSPHATE + METFORMIN HCL"
  },
  {
    "form": "EXTENDED RELEASE TABLET",
    "brand": "JANUMET XR 50/500 MG EXTENDED RELEASE TABLET",
    "route": "ORAL",
    "substance": "SITAGLIPTIN PHOSPHATE + METFORMIN HCL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "JANUVIA 100 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "SITAGLIPTIN PHOSPHATE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "JANUVIA 25 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "SITAGLIPTIN PHOSPHATE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "JANUVIA 50 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "SITAGLIPTIN PHOSPHATE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "JARDIANCE 10 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "EMPAGLIFLOZIN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "JARDIANCE 25 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "EMPAGLIFLOZIN"
  },
  {
    "form": "CONCENTRATE FOR SOLUTION FOR INFUSION",
    "brand": "JEMPERLI 500 MG/10ML CONCENTRATE FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "DOSTARLIMAB"
  },
  {
    "form": "CONCENTRATE AND SOLVENT FOR SOLUTION FOR INFUSION",
    "brand": "JEVTANA 60 MG CONCENTRATE AND SOLVENT FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "CABAZITAXEL"
  },
  {
    "form": "POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "brand": "JIVI 1000 IU POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "route": "IV",
    "substance": "DAMOCTOCOG ALFA PEGOL"
  },
  {
    "form": "POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "brand": "JIVI 2000 IU POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "route": "IV",
    "substance": "DAMOCTOCOG ALFA PEGOL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "JOFLAM 50 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "DICLOFENAC POTASSIUM"
  },
  {
    "form": "TABLET",
    "brand": "JORIVER FOLIC ACID 5 MG TABLET",
    "route": "ORAL",
    "substance": "FOLIC ACID"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "JOSIGLIP 100 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "SITAGLIPTIN HYDROCHLORIDE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "JOSIGLIP 50 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "SITAGLIPTIN HYDROCHLORIDE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "JOSIGLIP MET 50/1000 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "SITAGLIPTIN HYDROCHLORIDE + METFORMIN HYDROCHLORIDE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "JOSIGLIP MET 50/850 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "SITAGLIPTIN HYDROCHLORIDE + METFORMIN HYDROCHLORIDE"
  },
  {
    "form": "CAPSULE",
    "brand": "JOSWE FLAMEX 200 MG CAPSULE",
    "route": "ORAL",
    "substance": "CELECOXIB"
  },
  {
    "form": "CAPSULE",
    "brand": "JOSWE FLAMEX 200 MG CAPSULE  200 MG CAPSULE",
    "route": "ORAL",
    "substance": "CELECOXIB"
  },
  {
    "form": "CAPSULE",
    "brand": "JOSWE FLAMEX 400 MG CAPSULE",
    "route": "ORAL",
    "substance": "CELECOXIB"
  },
  {
    "form": "SYRUP",
    "brand": "JOSWE SOLOMAX 7.5 MG/5ML SYRUP",
    "route": "ORAL",
    "substance": "BUTAMIRATE CITRATE"
  },
  {
    "form": "ENTERIC COATED TABLET",
    "brand": "JUBIUM 20 MG ENTERIC COATED TABLET",
    "route": "ORAL",
    "substance": "ESOMEPRAZOLE MAGNESIUM TRIHYDRATE"
  },
  {
    "form": "ENTERIC COATED TABLET",
    "brand": "JUBIUM 40 MG ENTERIC COATED TABLET",
    "route": "ORAL",
    "substance": "ESOMEPRAZOLE MAGNESIUM TRIHYDRATE"
  },
  {
    "form": "SOFT GELATIN CAPSULE",
    "brand": "JULDIFO 40 MG SOFT GELATIN CAPSULE",
    "route": "ORAL",
    "substance": "ENZALUTAMIDE"
  },
  {
    "form": "POWDER FOR ORAL SUSPENSION",
    "brand": "JULMENTIN 156 MG/5ML POWDER FOR ORAL SUSPENSION",
    "route": "ORAL",
    "substance": "AMOXICILLIN + CLAVULANIC ACID"
  },
  {
    "form": "TABLET",
    "brand": "JULMENTIN 2X 1 G TABLET",
    "route": "ORAL",
    "substance": "AMOXICILLIN + CLAVULANIC ACID"
  },
  {
    "form": "POWDER FOR ORAL SUSPENSION",
    "brand": "JULMENTIN 2X 457 MG/5ML POWDER FOR ORAL SUSPENSION",
    "route": "ORAL",
    "substance": "AMOXICILLIN + CLAVULANIC ACID"
  },
  {
    "form": "TABLET",
    "brand": "JULMENTIN 375 MG TABLET",
    "route": "ORAL",
    "substance": "AMOXICILLIN + CLAVULANIC ACID"
  },
  {
    "form": "POWDER FOR ORAL SUSPENSION",
    "brand": "JULMENTIN ES 642.9 MG/5ML POWDER FOR ORAL SUSPENSION",
    "route": "ORAL",
    "substance": "AMOXICILLIN + CLAVULANIC ACID"
  },
  {
    "form": "POWDER FOR ORAL SUSPENSION",
    "brand": "JULMENTIN FORTE 312 MG/5ML POWDER FOR ORAL SUSPENSION",
    "route": "ORAL",
    "substance": "AMOXICILLIN + CLAVULANIC ACID"
  },
  {
    "form": "TABLET",
    "brand": "JULMENTIN FORTE 625 MG TABLET",
    "route": "ORAL",
    "substance": "AMOXICILLIN + CLAVULANIC ACID"
  },
  {
    "form": "POWDER FOR ORAL SUSPENSION",
    "brand": "JULPHAMOX 250 MG/5ML POWDER FOR ORAL SUSPENSION",
    "route": "ORAL",
    "substance": "AMOXICILLIN"
  },
  {
    "form": "CAPSULE",
    "brand": "JULPHAMOX 500 MG CAPSULE",
    "route": "ORAL",
    "substance": "AMOXICILLIN"
  },
  {
    "form": "ENTERIC COATED TABLET",
    "brand": "JUSPRIN 81 MG ENTERIC COATED TABLET",
    "route": "ORAL",
    "substance": "ACETYLSALICYLIC ACID"
  },
  {
    "form": "POWDER FOR CONCENTRATE FOR SOLUTION FOR INFUSION",
    "brand": "KADCYLA 100 MG POWDER FOR CONCENTRATE FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "TRASTUZUMAB EMTANSINE"
  },
  {
    "form": "POWDER FOR CONCENTRATE FOR SOLUTION FOR INFUSION",
    "brand": "KADCYLA 160 MG POWDER FOR CONCENTRATE FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "TRASTUZUMAB EMTANSINE"
  },
  {
    "form": "SYRUP",
    "brand": "KAFOSED 15 MG/5ML SYRUP",
    "route": "ORAL",
    "substance": "DEXTROMETHORPHAN HYDROBROMIDE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "KALETRA 200/50 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "LOPINAVIR + RITONAVIR"
  },
  {
    "form": "ORAL SOLUTION",
    "brand": "KALETRA 80/20 MG/ML ORAL SOLUTION",
    "route": "ORAL",
    "substance": "LOPINAVIR + RITONAVIR"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "KALMO 8 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "LORNOXICAM"
  },
  {
    "form": "CONCENTRATE FOR SOLUTION FOR INFUSION",
    "brand": "KANUMA 20 MG/10ML CONCENTRATE FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "SEBELIPASE ALFA"
  },
  {
    "form": "POWDER FOR CONCENTRATE FOR SOLUTION FOR INFUSION",
    "brand": "KANVASIV 50 MG POWDER FOR CONCENTRATE FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "CASPOFUNGIN ACETATE"
  },
  {
    "form": "POWDER FOR CONCENTRATE FOR SOLUTION FOR INFUSION",
    "brand": "KANVASIV 70 MG POWDER FOR CONCENTRATE FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "CASPOFUNGIN ACETATE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "KAPETRAL 150 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "CAPECITABINE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "KAPETRAL 500 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "CAPECITABINE"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "KAPRON 100 MG/ML SOLUTION FOR INJECTION",
    "route": "IV",
    "substance": "TRANEXAMIC ACID"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "KAPRON 500 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "TRANEXAMIC ACID"
  },
  {
    "form": "POWDER FOR SOLUTION FOR INFUSION",
    "brand": "KARPILRED 60 MG POWDER FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "CARFILZOMIB"
  },
  {
    "form": "SYRUP",
    "brand": "KDIRON 200 MG/5ML SYRUP",
    "route": "ORAL",
    "substance": "FERROUS SULFATE"
  },
  {
    "form": "TABLET",
    "brand": "KEMADRIN 5 MG TABLET",
    "route": "ORAL",
    "substance": "PROCYCLIDINE HCL"
  },
  {
    "form": "CREAM",
    "brand": "KENAZOLE 2 % CREAM",
    "route": "TOPICAL",
    "substance": "KETOCONAZOLE"
  },
  {
    "form": "SHAMPOO",
    "brand": "KENAZOLE 2 % SHAMPOO",
    "route": "TOPICAL",
    "substance": "KETOCONAZOLE"
  },
  {
    "form": "POWDER FOR SOLUTION FOR INJECTION/INFUSION",
    "brand": "KENZOPRAZOL 40 MG POWDER FOR SOLUTION FOR INJECTION/INFUSION",
    "route": "IV",
    "substance": "ESOMEPRAZOLE"
  },
  {
    "form": "CONCENTRATE FOR SOLUTION FOR INFUSION",
    "brand": "KEPPRA 100 MG/ML CONCENTRATE FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "LEVETIRACETAM"
  },
  {
    "form": "ORAL SOLUTION",
    "brand": "KEPPRA 100 MG/ML ORAL SOLUTION",
    "route": "ORAL",
    "substance": "LEVETIRACETAM"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "KEPPRA 1000 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "LEVETIRACETAM"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "KEPPRA 250 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "LEVETIRACETAM"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "KEPPRA 500 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "LEVETIRACETAM"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "KERENDIA 10 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "FINERENONE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "KERENDIA 20 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "FINERENONE"
  },
  {
    "form": "SOLUTION FOR INJECTION IN PRE-FILLED PEN",
    "brand": "KESIMPTA 20 MG/0.4ML SOLUTION FOR INJECTION IN PRE-FILLED PEN",
    "route": "SC",
    "substance": "OFATUMUMAB"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "KETESSE 25 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "DEXKETOPROFEN TROMETAMOL"
  },
  {
    "form": "CONCENTRATE FOR SOLUTION FOR INFUSION/INJECTION",
    "brand": "KETESSE 50/2 MG/ML CONCENTRATE FOR SOLUTION FOR INFUSION/INJECTION",
    "route": "IV/IM",
    "substance": "DEXKETOPROFEN TROMETAMOL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "KETOROL 10 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "KETOROLAC TROMETHAMINE"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "KETOROL 30 MG/ML SOLUTION FOR INJECTION",
    "route": "IV/IM",
    "substance": "KETOROLAC TROMETAMOL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "KETOVA 100 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "IMATINIB MESYLATE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "KETOVA 400 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "IMATINIB MESYLATE"
  },
  {
    "form": "CONCENTRATE FOR SOLUTION FOR INFUSION",
    "brand": "KEYTRUDA 25 MG/ML CONCENTRATE FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "PEMBROLIZUMAB"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "K-FLAM 50 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "DICLOFENAC POTASSIUM"
  },
  {
    "form": "POWDER FOR ORAL SOLUTION",
    "brand": "K-FLAM 50 MG POWDER FOR ORAL SOLUTION",
    "route": "ORAL",
    "substance": "DICLOFENAC POTASSIUM"
  },
  {
    "form": "SOLUTION FOR INFUSION",
    "brand": "KIOVIG 1 G/10ML SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "HUMAN NORMAL IMMUNOGLOBULIN"
  },
  {
    "form": "SOLUTION FOR INFUSION",
    "brand": "KIOVIG 10 G/100ML SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "HUMAN NORMAL IMMUNOGLOBULIN"
  },
  {
    "form": "SOLUTION FOR INFUSION",
    "brand": "KIOVIG 2.5 G/25ML SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "HUMAN NORMAL IMMUNOGLOBULIN"
  },
  {
    "form": "SOLUTION FOR INFUSION",
    "brand": "KIOVIG 20 G/200ML SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "HUMAN NORMAL IMMUNOGLOBULIN"
  },
  {
    "form": "SOLUTION FOR INFUSION",
    "brand": "KIOVIG 5 G/50ML SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "HUMAN NORMAL IMMUNOGLOBULIN"
  },
  {
    "form": "SOLUTION FOR INJECTION IN PRE-FILLED PEN",
    "brand": "KIRSTY 100 U/ML SOLUTION FOR INJECTION IN PRE-FILLED PEN",
    "route": "SC",
    "substance": "INSULIN ASPART"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "KISQALI 200 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "RIBOCICLIB"
  },
  {
    "form": "SOLUTION FOR INFUSION",
    "brand": "KISUNLA 350 MG/20ML SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "DONANEMAB"
  },
  {
    "form": "GRANULES FOR ORAL SUSPENSION",
    "brand": "KLACID 125 MG/5ML GRANULES FOR ORAL SUSPENSION",
    "route": "ORAL",
    "substance": "CLARITHROMYCIN"
  },
  {
    "form": "TABLET",
    "brand": "KLACID 250 MG TABLET",
    "route": "ORAL",
    "substance": "CLARITHROMYCIN"
  },
  {
    "form": "COATED TABLET",
    "brand": "KLACID 500 MG COATED TABLET",
    "route": "ORAL",
    "substance": "CLARITHROMYCIN"
  },
  {
    "form": "POWDER FOR CONCENTRATE FOR SOLUTION FOR INFUSION",
    "brand": "KLACID 500 MG POWDER FOR CONCENTRATE FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "CLARITHROMYCIN"
  },
  {
    "form": "GRANULES FOR ORAL SUSPENSION",
    "brand": "KLACID PAEDIATRIC 250 MG/5ML GRANULES FOR ORAL SUSPENSION",
    "route": "ORAL",
    "substance": "CLARITHROMYCIN"
  },
  {
    "form": "MODIFIED RELEASE TABLET",
    "brand": "KLACID-XL 500 MG MODIFIED RELEASE TABLET",
    "route": "ORAL",
    "substance": "CLARITHROMYCIN"
  },
  {
    "form": "SYRUP",
    "brand": "KLARIHIST 5 MG/5ML SYRUP",
    "route": "ORAL",
    "substance": "LORATADINE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "KLAVOX 1 G FILM COATED TABLET",
    "route": "ORAL",
    "substance": "AMOXICILLIN + CLAVULANIC ACID"
  },
  {
    "form": "POWDER FOR ORAL SUSPENSION",
    "brand": "KLAVOX 156 MG/5ML POWDER FOR ORAL SUSPENSION",
    "route": "ORAL",
    "substance": "AMOXICILLIN + CLAVULANIC ACID"
  },
  {
    "form": "POWDER FOR ORAL SUSPENSION",
    "brand": "KLAVOX 228 MG/5ML POWDER FOR ORAL SUSPENSION",
    "route": "ORAL",
    "substance": "AMOXICILLIN + CLAVULANIC ACID"
  },
  {
    "form": "POWDER FOR ORAL SUSPENSION",
    "brand": "KLAVOX 312.5 MG/5ML POWDER FOR ORAL SUSPENSION",
    "route": "ORAL",
    "substance": "AMOXICILLIN + CLAVULANIC ACID"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "KLAVOX 375 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "AMOXICILLIN + CLAVULANIC ACID"
  },
  {
    "form": "POWDER FOR ORAL SUSPENSION",
    "brand": "KLAVOX 457 MG/5ML POWDER FOR ORAL SUSPENSION",
    "route": "ORAL",
    "substance": "AMOXICILLIN + CLAVULANIC ACID"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "KLAVOX 625 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "AMOXICILLIN + CLAVULANIC ACID"
  },
  {
    "form": "POWDER FOR ORAL SUSPENSION",
    "brand": "KLAVOX ES 600 642.9 MG/5ML POWDER FOR ORAL SUSPENSION",
    "route": "ORAL",
    "substance": "AMOXICILLIN + CLAVULANIC ACID"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "KLERIMED 250 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "CLARITHROMYCIN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "KLERIMED 500 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "CLARITHROMYCIN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "KOACT 1 G FILM COATED TABLET",
    "route": "ORAL",
    "substance": "AMOXICILLIN + CLAVULANIC ACID"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "KOACT 625 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "AMOXICILLIN + CLAVULANIC ACID"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "KOLITARDA 10 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ROSUVASTATIN CALCIUM"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "KOLITARDA 20 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ROSUVASTATIN CALCIUM"
  },
  {
    "form": "TABLET",
    "brand": "KOMBIGLYZE XR 2.5/1000 MG TABLET",
    "route": "ORAL",
    "substance": "SAXAGLIPTIN + METFORMIN HCL"
  },
  {
    "form": "TABLET",
    "brand": "KOMBIGLYZE XR 5/1000 MG TABLET",
    "route": "ORAL",
    "substance": "SAXAGLIPTIN + METFORMIN HCL"
  },
  {
    "form": "TABLET",
    "brand": "KOMBIGLYZE XR 5/500 MG TABLET",
    "route": "ORAL",
    "substance": "SAXAGLIPTIN + METFORMIN HCL"
  },
  {
    "form": "CAPSULE",
    "brand": "KOSELUGO 10 MG CAPSULE",
    "route": "ORAL",
    "substance": "SELUMETINIB"
  },
  {
    "form": "CAPSULE",
    "brand": "KOSELUGO 25 MG CAPSULE",
    "route": "ORAL",
    "substance": "SELUMETINIB"
  },
  {
    "form": "GRANULES",
    "brand": "KOSELUGO 5 MG GRANULES",
    "route": "ORAL",
    "substance": "SELUMETINIB"
  },
  {
    "form": "GRANULES",
    "brand": "KOSELUGO 7.5 MG GRANULES",
    "route": "ORAL",
    "substance": "SELUMETINIB"
  },
  {
    "form": "POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "brand": "KOVALTRY 1000 IU POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "route": "IV",
    "substance": "OCTOCOG ALFA (RECOMBINAT COAGULATION FACTOR VIII)"
  },
  {
    "form": "POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "brand": "KOVALTRY 250 IU POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "route": "IV",
    "substance": "OCTOCOG ALFA (RECOMBINAT COAGULATION FACTOR VIII)"
  },
  {
    "form": "POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "brand": "KOVALTRY 500 IU POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "route": "IV",
    "substance": "OCTOCOG ALFA (RECOMBINAT COAGULATION FACTOR VIII)"
  },
  {
    "form": "CONCENTRATE FOR SOLUTION FOR INFUSION",
    "brand": "KRABEVA 100 MG/4ML CONCENTRATE FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "BEVACIZUMAB"
  },
  {
    "form": "CONCENTRATE FOR SOLUTION FOR INFUSION",
    "brand": "KRABEVA 400 MG/16ML CONCENTRATE FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "BEVACIZUMAB"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "KROMAFINA 4 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ONDANSETRON HYDROCHLORIDE DIHYDRATE"
  },
  {
    "form": "ORAL SOLUTION",
    "brand": "KROMAFINA 4 MG/5ML ORAL SOLUTION",
    "route": "ORAL",
    "substance": "ONDANSETRON HYDROCHLORIDE DIHYDRATE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "KROMAFINA 8 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ONDANSETRON HYDROCHLORIDE DIHYDRATE"
  },
  {
    "form": "POWDER FOR SOLUTION FOR INJECTION",
    "brand": "KYPROLIS 60 MG POWDER FOR SOLUTION FOR INJECTION",
    "route": "IV",
    "substance": "CARFILZOMIB"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "KYTRIL 1 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "GRANISETRON"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "KYTRIL 1 MG/ML SOLUTION FOR INJECTION",
    "route": "IV",
    "substance": "GRANISETRON"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "KYTRIL 3 MG/3ML SOLUTION FOR INJECTION",
    "route": "IV",
    "substance": "GRANISETRON"
  },
  {
    "form": "SOLUTION FOR INFUSION",
    "brand": "LACTATED RINGER'S INJECTION   SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "SODIUM CHLORIDE 0.598G/100ML + POTASSIUM CHLORIDE 0.030G/100ML + CALCIUM CHLORIDE 0.020G/100ML + SODIUM LACTATE 0.310G/100ML"
  },
  {
    "form": "SOLUTION FOR INFUSION",
    "brand": "LACTATED RINGER'S INJECTION 6/0.2/0.3/3.1 G/L SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "SODIUM CHLORIDE + CALCIUM CHLORIDE DIHYDRATE + POTASSIUM CHLORIDE + SODIUM LACTATE"
  },
  {
    "form": "SOLUTION FOR INFUSION",
    "brand": "LACTATED RINGER'S INJECTION DEMO 0.32/0.6/0.04/0.027  % W/V SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "SODIUM LACTATE + SODIUM CHLORIDE + POTASSIUM CHLORIDE + CALCIUM CHLORIDE DIHYDRATE"
  },
  {
    "form": "DISPERSIBLE TABLET",
    "brand": "LAMICTAL LIQUI-TABS 100 MG DISPERSIBLE TABLET",
    "route": "ORAL",
    "substance": "LAMOTRIGINE"
  },
  {
    "form": "DISPERSIBLE TABLET",
    "brand": "LAMICTAL LIQUI-TABS 25 MG DISPERSIBLE TABLET",
    "route": "ORAL",
    "substance": "LAMOTRIGINE"
  },
  {
    "form": "DISPERSIBLE TABLET",
    "brand": "LAMICTAL LIQUI-TABS 5 MG DISPERSIBLE TABLET",
    "route": "ORAL",
    "substance": "LAMOTRIGINE"
  },
  {
    "form": "DISPERSIBLE TABLET",
    "brand": "LAMICTAL LIQUI-TABS 50 MG DISPERSIBLE TABLET",
    "route": "ORAL",
    "substance": "LAMOTRIGINE"
  },
  {
    "form": "CREAM",
    "brand": "LAMIFEN 1 % CREAM",
    "route": "TOPICAL",
    "substance": "TERBINAFINE HCL"
  },
  {
    "form": "TABLET",
    "brand": "LAMIFEN 250 MG TABLET",
    "route": "ORAL",
    "substance": "TERBINAFINE HCL"
  },
  {
    "form": "CREAM",
    "brand": "LAMISIL 1 % CREAM",
    "route": "TOPICAL",
    "substance": "TERBINAFINE HCL"
  },
  {
    "form": "CUTANEOUS SPRAY",
    "brand": "LAMISIL 1 % CUTANEOUS SPRAY",
    "route": "TOPICAL",
    "substance": "TERBINAFINE HCL"
  },
  {
    "form": "TABLET",
    "brand": "LAMISIL 125 MG TABLET",
    "route": "ORAL",
    "substance": "TERBINAFINE HCL"
  },
  {
    "form": "TABLET",
    "brand": "LAMISIL 250 MG TABLET",
    "route": "ORAL",
    "substance": "TERBINAFINE HCL"
  },
  {
    "form": "GEL",
    "brand": "LAMISIL DERMGEL 1 % GEL",
    "route": "TOPICAL",
    "substance": "TERBINAFINE"
  },
  {
    "form": "TABLET",
    "brand": "LAMITOR 100 MG TABLET",
    "route": "ORAL",
    "substance": "LAMOTRIGINE"
  },
  {
    "form": "TABLET",
    "brand": "LAMITOR 25 MG TABLET",
    "route": "ORAL",
    "substance": "LAMOTRIGINE"
  },
  {
    "form": "TABLET",
    "brand": "LAMITOR 50 MG TABLET",
    "route": "ORAL",
    "substance": "LAMOTRIGINE"
  },
  {
    "form": "POWDER FOR SOLUTION FOR INFUSION",
    "brand": "LAMZEDE 10 MG POWDER FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "VELMANASE ALFA"
  },
  {
    "form": "CAPSULE",
    "brand": "LANFAST 30 MG CAPSULE",
    "route": "ORAL",
    "substance": "LANSOPRAZOLE"
  },
  {
    "form": "TABLET",
    "brand": "LANOXIN 0.25 MG TABLET",
    "route": "ORAL",
    "substance": "DIGOXIN"
  },
  {
    "form": "ELIXIR",
    "brand": "LANOXIN PG 0.05 MG/ML ELIXIR",
    "route": "ORAL",
    "substance": "DIGOXIN"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "LANTUS 100 U/ML SOLUTION FOR INJECTION",
    "route": "SC",
    "substance": "INSULIN GLARGINE"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "LANTUS SOLOSTAR 100 U/ML SOLUTION FOR INJECTION",
    "route": "SC",
    "substance": "INSULIN GLARGINE"
  },
  {
    "form": "CAPSULE",
    "brand": "LANZOPRAL 30 MG CAPSULE",
    "route": "ORAL",
    "substance": "LANSOPRAZOL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "LAROZA 120 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "LURASIDONE HCL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "LAROZA 20 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "LURASIDONE HCL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "LAROZA 40 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "LURASIDONE HCL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "LAROZA 80 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "LURASIDONE HCL"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "LASIX 20 MG/2ML SOLUTION FOR INJECTION",
    "route": "IV/IM",
    "substance": "FUROSEMIDE SODIUM"
  },
  {
    "form": "TABLET",
    "brand": "LASIX 40 MG TABLET",
    "route": "ORAL",
    "substance": "FUROSEMIDE"
  },
  {
    "form": "POWDER FOR SOLUTION FOR INFUSION",
    "brand": "LASTINEM 500/500 MG POWDER FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "IMIPENEM + CILASTATIN"
  },
  {
    "form": "EYE DROPS",
    "brand": "LATANO 0.005 % W/V EYE DROPS",
    "route": "INTRAOCULAR",
    "substance": "LATANOPROST"
  },
  {
    "form": "EYE DROPS",
    "brand": "LATANOCOM 0.005/0.5 % W/V EYE DROPS",
    "route": "INTRAOCULAR",
    "substance": "LATANOPROST + TIMOLOL MALEATE"
  },
  {
    "form": "EYE DROPS",
    "brand": "LATANOPROST 50 MCG/ML EYE DROPS",
    "route": "OPHTHALMIC",
    "substance": "LATANOPROST"
  },
  {
    "form": "OPHTHALMIC SOLUTION",
    "brand": "LATOPI 50 MCG/ML OPHTHALMIC SOLUTION",
    "route": "OPHTHALMIC",
    "substance": "LATANOPROST"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "LATUDA 20 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "LURASIDONE HCL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "LATUDA 40 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "LURASIDONE HCL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "LATUDA 80 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "LURASIDONE HCL"
  },
  {
    "form": "ORAL SOLUTION",
    "brand": "LAVIE 100 MG/ML ORAL SOLUTION",
    "route": "ORAL",
    "substance": "LEVETIRACETAM"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "LAVIE 1000 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "LEVETIRACETAM"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "LAVIE 500 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "LEVETIRACETAM"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "LAVINDA 5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "LINAGLIPTIN"
  },
  {
    "form": "TABLET",
    "brand": "LAVISTINA 16 MG TABLET",
    "route": "ORAL",
    "substance": "BETAHISTINE DIHYDROCHLORIDE"
  },
  {
    "form": "TABLET",
    "brand": "LAVISTINA 24 MG TABLET",
    "route": "ORAL",
    "substance": "BETAHISTINE DIHYDROCHLORIDE"
  },
  {
    "form": "TABLET",
    "brand": "LAVISTINA 8 MG TABLET",
    "route": "ORAL",
    "substance": "BETAHISTINE DIHYDROCHLORIDE"
  },
  {
    "form": "SUPPOSITORY",
    "brand": "LAXOCODYL 10 MG SUPPOSITORY",
    "route": "RECTAL",
    "substance": "BISACODYL"
  },
  {
    "form": "SUPPOSITORY",
    "brand": "LAXOCODYL 5 MG SUPPOSITORY",
    "route": "RECTAL",
    "substance": "BISACODYL"
  },
  {
    "form": "SUPPOSITORY",
    "brand": "LAXOLYNE 1800 MG  SUPPOSITORY",
    "route": "RECTAL",
    "substance": "GLYCERIN"
  },
  {
    "form": "ORAL SUSPENSION",
    "brand": "LAXOMAG 7.5 G/100ML ORAL SUSPENSION",
    "route": "ORAL",
    "substance": "MAGNESIUM HYDROXIDE"
  },
  {
    "form": "FILM-COATED TABLET",
    "brand": "LAZCLUZE 240 MG FILM-COATED TABLET",
    "route": "ORAL",
    "substance": "LAZERTINIB MESYLATE MONOHYDRATE"
  },
  {
    "form": "FILM-COATED TABLET",
    "brand": "LAZCLUZE 80 MG FILM-COATED TABLET",
    "route": "ORAL",
    "substance": "LAZERTINIB MESYLATE MONOHYDRATE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "LAZURE 100 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "LACOSAMIDE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "LAZURE 200 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "LACOSAMIDE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "LAZURE 50 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "LACOSAMIDE"
  },
  {
    "form": "ORAL SOLUTION",
    "brand": "L-CET 0.5 MG/ML ORAL SOLUTION",
    "route": "ORAL",
    "substance": "LEVOCETIRIZINE DIHYDROCHLORIDE"
  },
  {
    "form": "TABLET",
    "brand": "L-CET 5 MG TABLET",
    "route": "ORAL",
    "substance": "LEVOCETIRIZINE DIHYDROCHLORIDE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "LECITAL 20 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "CITALOPRAM HYDROBROMIDE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "LECITAL 40 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "CITALOPRAM HYDROBROMIDE"
  },
  {
    "form": "POWDER FOR CONCENTRATE FOR SOLUTION FOR INFUSION",
    "brand": "LECTRA 100 MG POWDER FOR CONCENTRATE FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "ANIDULAFUNGIN"
  },
  {
    "form": "GEL",
    "brand": "LEDAGA 160 MCG/G GEL",
    "route": "TOPICAL",
    "substance": "CHLORMETHINE HYDROCHLORIDE"
  },
  {
    "form": "OINTMENT",
    "brand": "LEDO 50 MG/GM OINTMENT",
    "route": "TOPICAL",
    "substance": "LIDOCAINE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "LEENA 5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "LINAGLIPTIN"
  },
  {
    "form": "TABLET",
    "brand": "LEFLOX 500 MG TABLET",
    "route": "ORAL",
    "substance": "LEVOFLOXACIN"
  },
  {
    "form": "CAPSULE",
    "brand": "LEGALON FORTE   CAPSULE",
    "route": "ORAL",
    "substance": "DRIED EXTRACT OF MILK THISTLE FRUITS (173.0MG - 186.7MG)"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "LEJAM 30 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "DAPOXETINE HCL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "LEJAM 60 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "DAPOXETINE HCL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "LEMITAT 500 MCG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ROFLUMILAST"
  },
  {
    "form": "CONCENTRATE FOR SOLUTION FOR INFUSION",
    "brand": "LEMTRADA 12 MG CONCENTRATE FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "ALEMTUZUMAB"
  },
  {
    "form": "CAPSULE",
    "brand": "LENADEX 10 10 MG CAPSULE",
    "route": "ORAL",
    "substance": "LENALIDOMIDE"
  },
  {
    "form": "CAPSULE",
    "brand": "LENADEX 25 25 MG CAPSULE",
    "route": "ORAL",
    "substance": "LENALIDOMIDE"
  },
  {
    "form": "CAPSULE",
    "brand": "LENADEX 5 5 MG CAPSULE",
    "route": "ORAL",
    "substance": "LENALIDOMIDE"
  },
  {
    "form": "HARD CAPSULE",
    "brand": "LENALIDOMIDE SPC 10 MG HARD CAPSULE",
    "route": "ORAL",
    "substance": "LENALIDOMIDE"
  },
  {
    "form": "HARD CAPSULE",
    "brand": "LENALIDOMIDE SPC 15 MG HARD CAPSULE",
    "route": "ORAL",
    "substance": "LENALIDOMIDE"
  },
  {
    "form": "HARD CAPSULE",
    "brand": "LENALIDOMIDE SPC 25 MG HARD CAPSULE",
    "route": "ORAL",
    "substance": "LENALIDOMIDE"
  },
  {
    "form": "HARD CAPSULE",
    "brand": "LENALIDOMIDE SPC 5 MG HARD CAPSULE",
    "route": "ORAL",
    "substance": "LENALIDOMIDE"
  },
  {
    "form": "CAPSULE",
    "brand": "LENANGIO 10 10 MG CAPSULE",
    "route": "ORAL",
    "substance": "LENALIDOMIDE"
  },
  {
    "form": "CAPSULE",
    "brand": "LENANGIO 25 25 MG CAPSULE",
    "route": "ORAL",
    "substance": "LENALIDOMIDE"
  },
  {
    "form": "CAPSULE",
    "brand": "LENANGIO 5 5 MG CAPSULE",
    "route": "ORAL",
    "substance": "LENALIDOMIDE"
  },
  {
    "form": "SOLUTION FOR INFUSION",
    "brand": "LENIOL 1 % W/V SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "PARACETAMOL"
  },
  {
    "form": "HARD CAPSULE",
    "brand": "LENVIMA 10 MG HARD CAPSULE",
    "route": "ORAL",
    "substance": "LENVATINIB MESILATE"
  },
  {
    "form": "HARD CAPSULE",
    "brand": "LENVIMA 4 MG HARD CAPSULE",
    "route": "ORAL",
    "substance": "LENVATINIB MESILATE"
  },
  {
    "form": "TABLET",
    "brand": "LEPONEX 100 MG TABLET",
    "route": "ORAL",
    "substance": "CLOZAPINE"
  },
  {
    "form": "TABLET",
    "brand": "LEPONEX 25 MG TABLET",
    "route": "ORAL",
    "substance": "CLOZAPINE"
  },
  {
    "form": "CONCENTRATE FOR SOLUTION FOR INFUSION",
    "brand": "LEQEMBI 200 MG/2ML CONCENTRATE FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "LECANEMAB"
  },
  {
    "form": "CONCENTRATE FOR SOLUTION FOR INFUSION",
    "brand": "LEQEMBI 500 MG/5ML CONCENTRATE FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "LECANEMAB"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "LEQVIO 284 MG/1.5ML SOLUTION FOR INJECTION",
    "route": "SC",
    "substance": "INCLISIRAN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "LERCADIP 10 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "LERCANIDIPINE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "LERCADIP 20 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "LERCANIDIPINE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "LESCOL XL 80 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "FLUVASTATIN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "LETRO-DENK 2.5 2.5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "LETROZOLE"
  },
  {
    "form": "LIQUID INJECTION",
    "brand": "LEUCOVORIN CALCIUM  300 MG/30ML LIQUID INJECTION",
    "route": "IV/IM",
    "substance": "LEUCOVORIN CALCIUM"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "LEVANIX 500 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "LEVOFLOXACIN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "LEVAQUIN  500 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "LEVOFLOXACIN HEMIHYDRATE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "LEVAR 5 5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "LEVOCETIRIZINE DIHYDROCHLORIDE"
  },
  {
    "form": "SOLUTION FOR INJECTION IN PRE-FILLED PEN",
    "brand": "LEVEMIR FLEXPEN 100 U/ML SOLUTION FOR INJECTION IN PRE-FILLED PEN",
    "route": "SC",
    "substance": "INSULIN DETEMIR RDNA"
  },
  {
    "form": "EXTENDED RELEASE FILM COATED TABLET",
    "brand": "LEVETAM XR 500 MG EXTENDED RELEASE FILM COATED TABLET",
    "route": "ORAL",
    "substance": "LEVETIRACETAM"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "LEVITRA 10 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "VARDENAFIL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "LEVITRA 20 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "VARDENAFIL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "LEVITRA 5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "VARDENAFIL"
  },
  {
    "form": "TABLET",
    "brand": "LEVOBAT 500 MG TABLET",
    "route": "ORAL",
    "substance": "LEVOFLOXACIN"
  },
  {
    "form": "TABLET",
    "brand": "LEVOFLOX 500 MG TABLET",
    "route": "ORAL",
    "substance": "LEVOFLOXACIN"
  },
  {
    "form": "SOLUTION FOR INFUSION",
    "brand": "LEVOFLOXACIN-TABUK 500 MG/100ML SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "LEVOFLOXACIN HEMIHYDRATE"
  },
  {
    "form": "FILM-COATED TABLET",
    "brand": "LEVOJUB 500 MG FILM-COATED TABLET",
    "route": "ORAL",
    "substance": "LEVOFLOXACIN HEMIHYDRATE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "LEVOMAC 500 500 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "LEVOFLOXACIN HEMIHYDRATE"
  },
  {
    "form": "SOLUTION FOR INFUSION",
    "brand": "LEVONIC 5 MG/ML SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "LEVOFLOXACIN HEMIHYDRATES"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "LEVONIC 500 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "LEVOFLOXACIN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "LEVOTAB 500 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "LEVOFLOXACIN HEMIHYDRATE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "LEVOXIN 500 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "LEVOFLOXACIN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "LEVOZAL 5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "LEVOCETIRIZINE DIHYDROCHLORIDE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "LEVOZIN  5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "LEVOCETIRIZINE DIHYDROCHLORIDE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "LEXAR 10 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "PRASUGREL HCL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "LEXAR 5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "PRASUGREL HCL"
  },
  {
    "form": "TABLET",
    "brand": "LEXOPAM 3 MG TABLET",
    "route": "ORAL",
    "substance": "BROMAZEPAM"
  },
  {
    "form": "TABLET",
    "brand": "LEZODEX 2.5 MG TABLET",
    "route": "ORAL",
    "substance": "LETROZOLE"
  },
  {
    "form": "SUGAR COATED TABLET",
    "brand": "LIBRAX 5/2.5 MG SUGAR COATED TABLET",
    "route": "ORAL",
    "substance": "CHLORDIAZEPOXIDE + CLIDINIUM BROMIDE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "LIBSA 10 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "RIVAROXABAN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "LIBSA 15 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "RIVAROXABAN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "LIBSA 20 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "RIVAROXABAN"
  },
  {
    "form": "CREAM",
    "brand": "LICAN 1 % W/W CREAM",
    "route": "TOPICAL",
    "substance": "LULICONAZOLE"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "LIDGUCAINE 1 % SOLUTION FOR INJECTION",
    "route": "SC",
    "substance": "LIDOCAINE HCL"
  },
  {
    "form": "OINTMENT",
    "brand": "LIDOCAINE 5 % OINTMENT",
    "route": "TOPICAL",
    "substance": "LIDOCAINE"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "LIDOCAINE HCL 2 % SOLUTION FOR INJECTION",
    "route": "IV/IM/SC",
    "substance": "LIDOCAINE HCL"
  },
  {
    "form": "CAPSULE",
    "brand": "LIDOVA 10 MG CAPSULE",
    "route": "ORAL",
    "substance": "LENALIDOMIDE"
  },
  {
    "form": "CAPSULE",
    "brand": "LIDOVA 25 MG CAPSULE",
    "route": "ORAL",
    "substance": "LENALIDOMIDE"
  },
  {
    "form": "CAPSULE",
    "brand": "LIDOVA 5 MG CAPSULE",
    "route": "ORAL",
    "substance": "LENALIDOMIDE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "LIFANCE 10 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "SOLIFENACIN SUCCINATE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "LIFANCE 5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "SOLIFENACIN SUCCINATE"
  },
  {
    "form": "FILM-COATED TABLET",
    "brand": "LINAJENT 5 MG FILM-COATED TABLET",
    "route": "ORAL",
    "substance": "LINAGLIPTIN"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "LINCOCIN 300 MG/ML SOLUTION FOR INJECTION",
    "route": "IV",
    "substance": "LINCOMYCIN HCL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "LINCRET 5 5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "LINAGLIPTIN"
  },
  {
    "form": "TABLET",
    "brand": "LINDEC 600 MG TABLET",
    "route": "ORAL",
    "substance": "LINEZOLID"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "LINESTA 5  5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "LINAGLIPTIN"
  },
  {
    "form": "POWDER FOR ORAL SUSPENSION",
    "brand": "LINEX KIDS 1000000000 CFU POWDER FOR ORAL SUSPENSION",
    "route": "ORAL",
    "substance": "BIFIDOBACTERIUM ANIMALIS SUBSP. LACTIS BB-12"
  },
  {
    "form": "TABLET",
    "brand": "LINOPRIL 10 MG TABLET",
    "route": "ORAL",
    "substance": "LISINOPRIL"
  },
  {
    "form": "TABLET",
    "brand": "LINOPRIL 20 MG TABLET",
    "route": "ORAL",
    "substance": "LISINOPRIL"
  },
  {
    "form": "TABLET",
    "brand": "LINOPRIL 5 MG TABLET",
    "route": "ORAL",
    "substance": "LISINOPRIL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "LINTRA  5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "LINAGLIPTIN"
  },
  {
    "form": "TABLET",
    "brand": "LIORESAL 10 MG TABLET",
    "route": "ORAL",
    "substance": "BACLOFEN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "LIPANTHYL 145 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "FENOFIBRATE"
  },
  {
    "form": "CAPSULE",
    "brand": "LIPANTHYL 200 MG CAPSULE",
    "route": "ORAL",
    "substance": "FENOFIBRATE"
  },
  {
    "form": "EMULSION FOR INFUSION",
    "brand": "LIPIDEM 20% 200 MG/ML EMULSION FOR INFUSION",
    "route": "IV",
    "substance": "SOYA-BEAN OIL, REFINED + MEDIUM-CHAIN TRIGLYCERIDES + OMEGA-3-ACID TRIGLYCERIDES"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "LIPITOR 10 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ATORVASTATIN HEMICALCIUM"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "LIPITOR 20 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ATORVASTATIN HEMICALCIUM"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "LIPITOR 40 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ATORVASTATIN HEMICALCIUM"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "LIPITOR 80 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ATORVASTATIN HEMICALCIUM"
  },
  {
    "form": "EYE GEL",
    "brand": "LIPOSIC 2 MG/G EYE GEL",
    "route": "OPHTHALMIC",
    "substance": "CARBOMER"
  },
  {
    "form": "TABLET",
    "brand": "LISINO 10 MG TABLET",
    "route": "ORAL",
    "substance": "LISINOPRIL"
  },
  {
    "form": "TABLET",
    "brand": "LISINO 20 MG TABLET",
    "route": "ORAL",
    "substance": "LISINOPRIL"
  },
  {
    "form": "TABLET",
    "brand": "LISINO 5 MG TABLET",
    "route": "ORAL",
    "substance": "LISINOPRIL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "LIVAZO 2 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "PITAVASTATIN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "LIVAZO 4 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "PITAVASTATIN"
  },
  {
    "form": "TABLET",
    "brand": "LIVIAL 2.5 MG TABLET",
    "route": "ORAL",
    "substance": "TIBOLONE"
  },
  {
    "form": "EYE DROPS",
    "brand": "LIVOSTIN 0.5 MG/ML EYE DROPS",
    "route": "OPHTHALMIC",
    "substance": "LEVOCABASTINE HCL"
  },
  {
    "form": "NASAL SPRAY",
    "brand": "LIVOSTIN 0.5 MG/ML NASAL SPRAY",
    "route": "NASAL",
    "substance": "LEVOCABASTINE HCL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "LIVOX 500 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "LEVOFLOXACIN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "LIVTENCITY 200 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "MARIBAVIR"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "LIXIANA 15 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "EDOXABAN TOSILATE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "LIXIANA 30 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "EDOXABAN TOSILATE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "LIXIANA 60 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "EDOXABAN TOSILATE"
  },
  {
    "form": "TABLET",
    "brand": "LOANTA 10 MG TABLET",
    "route": "ORAL",
    "substance": "BACLOFEN"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "LOCAN 2 % SOLUTION FOR INJECTION",
    "route": "SUBCUTANEOUS",
    "substance": "LIDOCAINE HCL"
  },
  {
    "form": "CREAM",
    "brand": "LOCASONE CREAM 0.1 % W/W CREAM",
    "route": "TOPICAL",
    "substance": "MOMETASONE FUROATE"
  },
  {
    "form": "CREAM",
    "brand": "LOCASONE M CREAM 0.1/2 % W/W CREAM",
    "route": "TOPICAL",
    "substance": "MOMETASONE FUROATE + MICONAZOLE NITRATE"
  },
  {
    "form": "OINTMENT",
    "brand": "LOCASONE S OINTMENT 0.1/5 % W/W OINTMENT",
    "route": "TOPICAL",
    "substance": "MOMETASONE FUROATE + SALICYLIC ACID"
  },
  {
    "form": "MEDICATED NAIL LACQUER",
    "brand": "LOCERYL NAIL LACQUER 5 % MEDICATED NAIL LACQUER",
    "route": "TOPICAL",
    "substance": "AMOROLFINE HCL"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "LOC-N (INTRATHECAL) 0.5% 20 MG/4 ML SOLUTION FOR INJECTION",
    "route": "INTRATHECAL",
    "substance": "BUPIVACAINE HCL"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "LOC-N 0.25 % 50 MG/20 ML SOLUTION FOR INJECTION",
    "route": "SC",
    "substance": "BUPIVACAINE HCL"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "LOC-N 0.5 % 100 MG/20 ML SOLUTION FOR INJECTION",
    "route": "SC",
    "substance": "BUPIVACAINE HCL"
  },
  {
    "form": "PROLONGED RELEASE TABLET",
    "brand": "LODIAB XR 1000 MG PROLONGED RELEASE TABLET",
    "route": "ORAL",
    "substance": "METFORMIN HCL"
  },
  {
    "form": "PROLONGED RELEASE TABLET",
    "brand": "LODIAB XR 750 MG PROLONGED RELEASE TABLET",
    "route": "ORAL",
    "substance": "METFORMIN HCL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "LODIVA 10/160 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "AMLODIPINE BESYLATE + VALSARTAN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "LODIVA PLUS 10/160/12.5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "AMLODIPINE + VALSARTAN + HYDROCHLOROTHIAZIDE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "LODIVA PLUS 10/160/25 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "AMLODIPINE + VALSARTAN + HYDROCHLOROTHIAZIDE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "LODIVA PLUS 5/160/12.5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "AMLODIPINE + VALSARTAN + HYDROCHLOROTHIAZIDE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "LODIVA PLUS 5/160/25 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "AMLODIPINE + VALSARTAN + HYDROCHLOROTHIAZIDE"
  },
  {
    "form": "TABLET",
    "brand": "LOFLAM 100 MG TABLET",
    "route": "ORAL",
    "substance": "ACECLOFENAC"
  },
  {
    "form": "TABLET",
    "brand": "LOHIST 10 MG TABLET",
    "route": "ORAL",
    "substance": "LORATADINE"
  },
  {
    "form": "SYRUP",
    "brand": "LOHIST 5 MG/5ML SYRUP",
    "route": "ORAL",
    "substance": "LORATADINE"
  },
  {
    "form": "SYRUP",
    "brand": "LOHIST-EXTRA 5/60 MG/5ML SYRUP",
    "route": "ORAL",
    "substance": "LORATADINE + PSEUDOEPHEDRINE HCL"
  },
  {
    "form": "POWDER FOR ORAL SUSPENSION",
    "brand": "LOKELMA 10 G POWDER FOR ORAL SUSPENSION",
    "route": "ORAL",
    "substance": "SODIUM ZIRCONIUM CYCLOSILICATE"
  },
  {
    "form": "POWDER FOR ORAL SUSPENSION",
    "brand": "LOKELMA 5 G POWDER FOR ORAL SUSPENSION",
    "route": "ORAL",
    "substance": "SODIUM ZIRCONIUM CYCLOSILICATE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "LOMAX 400 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "LOMEFLOXACIN"
  },
  {
    "form": "OVULES",
    "brand": "LOMEXIN 200 MG OVULES",
    "route": "VAGINAL",
    "substance": "FENTICONAZOLE NITRATE"
  },
  {
    "form": "OVULES",
    "brand": "LOMEXIN 600 MG OVULES",
    "route": "VAGINAL",
    "substance": "FENTICONAZOLE NITRATE"
  },
  {
    "form": "OVULES",
    "brand": "LOMEXIN T 1000 MG OVULES",
    "route": "VAGINAL",
    "substance": "FENTICONAZOLE NITRATE"
  },
  {
    "form": "CAPSULE",
    "brand": "LOMIDEX 2 MG CAPSULE",
    "route": "ORAL",
    "substance": "LOPERAMIDE HCL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "LONSURF 15/6.14 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "TRIFLURIDINE + TIPIRACIL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "LONSURF 20/8.19 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "TRIFLURIDINE + TIPIRACIL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "LOPID 600 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "GEMFIBROZIL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "LOPIRITO 200/50 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "LOPINAVIR + RITONAVIR"
  },
  {
    "form": "TABLET",
    "brand": "LOPRAM 20 MG TABLET",
    "route": "ORAL",
    "substance": "CITALOPRAM HYDROBROMIDE"
  },
  {
    "form": "TABLET",
    "brand": "LORADAD 10 MG TABLET",
    "route": "ORAL",
    "substance": "LORATADINE"
  },
  {
    "form": "SYRUP",
    "brand": "LORADAD 5 MG/5ML SYRUP",
    "route": "ORAL",
    "substance": "LORATADINE"
  },
  {
    "form": "TABLET",
    "brand": "LORADAY 10 MG TABLET",
    "route": "ORAL",
    "substance": "LORATADINE"
  },
  {
    "form": "SYRUP",
    "brand": "LORADAY 5 MG/5ML SYRUP",
    "route": "ORAL",
    "substance": "LORATADINE"
  },
  {
    "form": "FILM-COATED TABLET",
    "brand": "LORADEX 5 MG FILM-COATED TABLET",
    "route": "ORAL",
    "substance": "DESLORATADINE"
  },
  {
    "form": "TABLET",
    "brand": "LORALIFE 10 MG TABLET",
    "route": "ORAL",
    "substance": "LORATADINE"
  },
  {
    "form": "SYRUP",
    "brand": "LORALIFE 5 MG/5ML SYRUP",
    "route": "ORAL",
    "substance": "LORATADINE"
  },
  {
    "form": "TABLET",
    "brand": "LORAMAX 10 MG TABLET",
    "route": "ORAL",
    "substance": "LORATADINE"
  },
  {
    "form": "SYRUP",
    "brand": "LORATIN 5 MG/5ML SYRUP",
    "route": "ORAL",
    "substance": "LORATADINE"
  },
  {
    "form": "TABLET",
    "brand": "LORBRENA 100 MG TABLET",
    "route": "ORAL",
    "substance": "LORLATINIB"
  },
  {
    "form": "TABLET",
    "brand": "LORBRENA 25 MG TABLET",
    "route": "ORAL",
    "substance": "LORLATINIB"
  },
  {
    "form": "TABLET",
    "brand": "LORINASE 5/120 MG TABLET",
    "route": "ORAL",
    "substance": "LORATADINE + PSEUDOEPHEDRINE SULFATE"
  },
  {
    "form": "SYRUP",
    "brand": "LORINASE 5/60 MG/5ML SYRUP",
    "route": "ORAL",
    "substance": "LORATADINE + PSEUDOEPHEDRINE SULFATE"
  },
  {
    "form": "EXTENDED RELEASE TABLET",
    "brand": "LORINASE-D 2.5/120 MG EXTENDED RELEASE TABLET",
    "route": "ORAL",
    "substance": "DESLORATADINE + PSEUDOEPHEDRINE SULFATE"
  },
  {
    "form": "TABLET",
    "brand": "LORINE 10 MG TABLET",
    "route": "ORAL",
    "substance": "LORATADINE"
  },
  {
    "form": "SYRUP",
    "brand": "LORINE 5 MG/5ML SYRUP",
    "route": "ORAL",
    "substance": "LORATADINE"
  },
  {
    "form": "FAST-MELTING TABLETS",
    "brand": "LORINE FM 10 MG FAST-MELTING TABLETS",
    "route": "ORAL",
    "substance": "LORATADINE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "LORVAST 10 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ATORVASTATIN CALCIUM"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "LORVAST 20 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ATORVASTATIN CALCIUM"
  },
  {
    "form": "TABLET",
    "brand": "LOSART 100 MG TABLET",
    "route": "ORAL",
    "substance": "LOSARTAN POTASSIUM"
  },
  {
    "form": "TABLET",
    "brand": "LOSART 50 MG TABLET",
    "route": "ORAL",
    "substance": "LOSARTAN POTASSIUM"
  },
  {
    "form": "TABLET",
    "brand": "LOSEC MUPS 20 MG TABLET",
    "route": "ORAL",
    "substance": "OMEPRAZOLE"
  },
  {
    "form": "OPHTHALMIC GEL",
    "brand": "LOTEMAX 0.5 % OPHTHALMIC GEL",
    "route": "OPHTHALMIC",
    "substance": "LOTEPREDNOL ETABONATE"
  },
  {
    "form": "OPHTHALMIC SUSPENSION",
    "brand": "LOTEMAX 0.5 % OPHTHALMIC SUSPENSION",
    "route": "OPHTHALMIC",
    "substance": "LOTEPREDNOL ETABONATE"
  },
  {
    "form": "CAPSULE",
    "brand": "LOTENSE 10 MG CAPSULE",
    "route": "ORAL",
    "substance": "AMLODIPINE BESYLATE"
  },
  {
    "form": "CAPSULE",
    "brand": "LOTENSE 5 MG CAPSULE",
    "route": "ORAL",
    "substance": "AMLODIPINE BESYLATE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "LOTEVAN 10/160 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "AMLODIPINE BESYLATE + VALSARTAN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "LOTEVAN 5/160 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "AMLODIPINE BESYLATE + VALSARTAN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "LOTEVAN PLUS 10/160/12.5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "AMLODIPINE + VALSARTAN + HYDROCHLOROTHIAZIDE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "LOTEVAN PLUS 5/160/12.5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "AMLODIPINE + VALSARTAN + HYDROCHLOROTHIAZIDE"
  },
  {
    "form": "EYE DROPS",
    "brand": "LOTINIL 0.5 / 0.3 % EYE DROPS",
    "route": "OPHTHALMIC",
    "substance": "LOTEPREDNOL ETABONATE MICRONIZED STERILE + TOBRAMYCIN"
  },
  {
    "form": "OPHTHALMIC SUSPENSION",
    "brand": "LOTRELL 0.5 % OPHTHALMIC SUSPENSION",
    "route": "OPHTHALMIC",
    "substance": "LOTEPREDNOL ETABONATE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "LOVA 160 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "VALSARTAN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "LOVA 80 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "VALSARTAN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "LOVA PLUS 160/12.5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "VALSARTAN + HYDROCHLOROTHIAZIDE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "LOVA PLUS 160/25 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "VALSARTAN + HYDROCHLOROTHIAZIDE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "LOVA PLUS 80/12.5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "VALSARTAN + HYDROCHLOROTHIAZIDE"
  },
  {
    "form": "TABLET",
    "brand": "LOVISTA 0.5 MG TABLET",
    "route": "ORAL",
    "substance": "CABERGOLINE"
  },
  {
    "form": "ORAL SUSPENSION",
    "brand": "LOVRAK 200 MG/5ML ORAL SUSPENSION",
    "route": "ORAL",
    "substance": "ACYCLOVIR"
  },
  {
    "form": "CREAM",
    "brand": "LOVRAK 5 % CREAM",
    "route": "TOPICAL",
    "substance": "ACYCLOVIR"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "LOVRAK 800 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ACYCLOVIR"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "LOW-LIP 600 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "GEMFIBROZIL"
  },
  {
    "form": "SOLUTION FOR INFUSION",
    "brand": "LOXAMOX 500 MG/100ML SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "LEVOFLOXACIN HEMIHYDRATES"
  },
  {
    "form": "EYE DROPS",
    "brand": "LOXTRA 3/2/0.4 MG/ML EYE DROPS",
    "route": "OPHTHALMIC",
    "substance": "OFLOXACIN + PREDNISOLONE ACETATE + TETRAHYDROZOLINE HCL"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "LUCENTIS 10 MG/ML SOLUTION FOR INJECTION",
    "route": "INTRAVITREAL",
    "substance": "RANIBIZUMAB"
  },
  {
    "form": "CAPSULE",
    "brand": "LUCONA  150 MG CAPSULE",
    "route": "ORAL",
    "substance": "FLUCONAZOLE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "LUFI-500 500 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "LEVOFLOXACIN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "LUKAST 10 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "MONTELUKAST SODIUM"
  },
  {
    "form": "CHEWABLE TABLET",
    "brand": "LUKAST 4 MG CHEWABLE TABLET",
    "route": "ORAL",
    "substance": "MONTELUKAST SODIUM"
  },
  {
    "form": "CHEWABLE TABLET",
    "brand": "LUKAST 5 MG CHEWABLE TABLET",
    "route": "ORAL",
    "substance": "MONTELUKAST SODIUM"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "LUKRA  10 MG  FILM COATED TABLET",
    "route": "ORAL",
    "substance": "MONTELUKAST SODIUM"
  },
  {
    "form": "PAEDIATRIC CHEWABLE TABLET",
    "brand": "LUKRA  4 MG  PAEDIATRIC CHEWABLE TABLET",
    "route": "ORAL",
    "substance": "MONTELUKAST SODIUM"
  },
  {
    "form": "PAEDIATRIC CHEWABLE TABLET",
    "brand": "LUKRA  5 MG  PAEDIATRIC CHEWABLE TABLET",
    "route": "ORAL",
    "substance": "MONTELUKAST SODIUM"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "LUNIA 20/10 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "SIMVASTATIN + EZETIMIBE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "LUNIA 40/10 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "SIMVASTATIN + EZETIMIBE"
  },
  {
    "form": "CONCENTRATE FOR SOLUTION FOR INFUSION",
    "brand": "LUNSUMIO 1 MG/1ML CONCENTRATE FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "MOSUNETUZUMAB"
  },
  {
    "form": "CONCENTRATE FOR SOLUTION FOR INFUSION",
    "brand": "LUNSUMIO 30 MG/30ML CONCENTRATE FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "MOSUNETUZUMAB"
  },
  {
    "form": "SYRUP",
    "brand": "LUSAM 10 MG/ML SYRUP",
    "route": "ORAL",
    "substance": "LACOSAMIDE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "LUSAM 100 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "LACOSAMIDE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "LUSAM 150 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "LACOSAMIDE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "LUSAM 200 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "LACOSAMIDE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "LUSAM 50 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "LACOSAMIDE"
  },
  {
    "form": "POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "brand": "LUVERIS 75 IU POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "route": "SC",
    "substance": "LUTROPIN ALFA"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "LYNPARZA 100 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "OLAPARIB"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "LYNPARZA 150 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "OLAPARIB"
  },
  {
    "form": "CAPSULE",
    "brand": "LYPFEN  200 MG CAPSULE",
    "route": "ORAL",
    "substance": "FENOFIBRATE"
  },
  {
    "form": "CAPSULE",
    "brand": "LYRICA 150 MG CAPSULE",
    "route": "ORAL",
    "substance": "PREGABALIN"
  },
  {
    "form": "CAPSULE",
    "brand": "LYRICA 25 MG CAPSULE",
    "route": "ORAL",
    "substance": "PREGABALIN"
  },
  {
    "form": "CAPSULE",
    "brand": "LYRICA 300 MG CAPSULE",
    "route": "ORAL",
    "substance": "PREGABALIN"
  },
  {
    "form": "CAPSULE",
    "brand": "LYRICA 50 MG CAPSULE",
    "route": "ORAL",
    "substance": "PREGABALIN"
  },
  {
    "form": "CAPSULE",
    "brand": "LYRICA 75 MG CAPSULE",
    "route": "ORAL",
    "substance": "PREGABALIN"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "LYUMJEV KWIKPEN 100 U/ML SOLUTION FOR INJECTION",
    "route": "SC",
    "substance": "INSULIN LISPRO"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "MAACY 10 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "MACITENTAN"
  },
  {
    "form": "ORAL SUSPENSION",
    "brand": "MAALOX 230/400 MG ORAL SUSPENSION",
    "route": "ORAL",
    "substance": "ALUMINIUM OXIDE + MAGNESIUM HYDROXIDE"
  },
  {
    "form": "ORAL SUSPENSION",
    "brand": "MAALOX PLUS 175/200/25 MG/5ML ORAL SUSPENSION",
    "route": "ORAL",
    "substance": "ALUMINIUM HYDROXIDE + MAGNESIUM HYDROXIDE + SIMETHICONE"
  },
  {
    "form": "CONCENTRATE FOR SOLUTION FOR INFUSION",
    "brand": "MABTHERA 100 MG/10ML CONCENTRATE FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "RITUXIMAB"
  },
  {
    "form": "CONCENTRATE FOR SOLUTION FOR INFUSION",
    "brand": "MABTHERA 500 MG/50ML CONCENTRATE FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "RITUXIMAB"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "MABTHERA SC 1400 MG/11.7ML SOLUTION FOR INJECTION",
    "route": "SC",
    "substance": "RITUXIMAB"
  },
  {
    "form": "TABLET",
    "brand": "MACROMAX 250 MG TABLET",
    "route": "ORAL",
    "substance": "AZITHROMYCIN"
  },
  {
    "form": "TABLET",
    "brand": "MACROMAX 500 MG TABLET",
    "route": "ORAL",
    "substance": "AZITHROMYCIN"
  },
  {
    "form": "CAPSULE",
    "brand": "MADOPAR 250 MG CAPSULE",
    "route": "ORAL",
    "substance": "LEVODOPA + BENSERAZIDE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "MAESTRO 50 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "SILDENAFIL CITRATE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "MAFEPAIN 500 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "MEFENAMIC ACID"
  },
  {
    "form": "SYRUP",
    "brand": "MAFO 100 MG/5ML SYRUP",
    "route": "ORAL",
    "substance": "IBUPROFEN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "MAFO 400 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "IBUPROFEN"
  },
  {
    "form": "ORAL SUSPENSION",
    "brand": "MAGNACEF 100 MG/5ML ORAL SUSPENSION",
    "route": "ORAL",
    "substance": "CEFIXIME"
  },
  {
    "form": "CAPSULE",
    "brand": "MAGNACEF 200 MG CAPSULE",
    "route": "ORAL",
    "substance": "CEFIXIME"
  },
  {
    "form": "CAPSULE",
    "brand": "MAGNACEF 400 MG CAPSULE",
    "route": "ORAL",
    "substance": "CEFIXIME"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "MAGNESIUM SULFATE 50 % W/V SOLUTION FOR INJECTION",
    "route": "IV/IM",
    "substance": "MAGNESIUM SULFATE"
  },
  {
    "form": "SOLUTION FOR INJECTION/INFUSION",
    "brand": "MAGNESIUM SULFATE KALCEKS 500 MG/ML SOLUTION FOR INJECTION/INFUSION",
    "route": "IV/IM",
    "substance": "MAGNESIUM SULFATE"
  },
  {
    "form": "POWDER FOR ORAL SUSPENSION",
    "brand": "MAR-MYCOPHENOLATE MOFETIL  200 MG/ML POWDER FOR ORAL SUSPENSION",
    "route": "ORAL",
    "substance": "MYCOPHENOLATE MOFETIL"
  },
  {
    "form": "ENTERIC COATED TABLET",
    "brand": "MAR-MYCOPHENOLIC ACID 180 MG ENTERIC COATED TABLET",
    "route": "ORAL",
    "substance": "MYCOPHENOLIC ACID"
  },
  {
    "form": "ENTERIC COATED TABLET",
    "brand": "MAR-MYCOPHENOLIC ACID 360 MG ENTERIC COATED TABLET",
    "route": "ORAL",
    "substance": "MYCOPHENOLIC ACID"
  },
  {
    "form": "TABLET",
    "brand": "MARVELON 0.150/0.030 MG TABLET",
    "route": "ORAL",
    "substance": "DESOGESTREL + ETHINYLESTRADIOL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "MATADOR 500 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "LEVOFLOXACIN"
  },
  {
    "form": "SOLUTION FOR INFUSION",
    "brand": "MATADOR 500 MG/100ML SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "LEVOFLOXACIN HEMIHYDRATE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "MATADOR 750 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "LEVOFLOXACIN"
  },
  {
    "form": "TABLET",
    "brand": "MAVENCLAD 10 MG TABLET",
    "route": "ORAL",
    "substance": "CLADRIBINE"
  },
  {
    "form": "TABLET",
    "brand": "MAXICLEAR HAY FEVER & SINUS  RELIEF 2.5/10 MG TABLET",
    "route": "ORAL",
    "substance": "LORATADINE + PHENYLEPHRINE HCL"
  },
  {
    "form": "EYE DROPS",
    "brand": "MAXIDEX 0.1 % EYE DROPS",
    "route": "OPHTHALMIC",
    "substance": "DEXAMETHASONE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "MAXIGESIC 500/150 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "PARACETAMOL + IBUPROFEN"
  },
  {
    "form": "SOLUTION FOR INFUSION",
    "brand": "MAXIGESIC IV 1000/300 MG/100ML SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "PARACETAMOL + IBUPROFEN"
  },
  {
    "form": "POWDER FOR SOLUTION FOR INJECTION/INFUSION",
    "brand": "MAXIL 750 MG POWDER FOR SOLUTION FOR INJECTION/INFUSION",
    "route": "IV/IM",
    "substance": "CEFUROXIME SODIUM"
  },
  {
    "form": "EYE DROPS",
    "brand": "MAXITROL   EYE DROPS",
    "route": "OPHTHALMIC",
    "substance": "DEXAMETHASONE 1MG/ML + NEOMYCIN SULFATE 3500IU/ML + POLYMYXIN B SULFATE 6000IU/ML"
  },
  {
    "form": "EYE OINTMENT",
    "brand": "MAXITROL   EYE OINTMENT",
    "route": "OPHTHALMIC",
    "substance": "DEXAMETHASONE 1MG/G + NEOMYCIN SULFATE 3500IU/G + POLYMYXIN B SULFATE 6000IU/G"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "MAYZENT 0.25 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "SIPONIMOD FUMARIC ACID"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "MAYZENT 2 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "SIPONIMOD FUMARIC ACID"
  },
  {
    "form": "POWDER FOR ORAL SUSPENSION",
    "brand": "MAZIT 200 MG/5ML POWDER FOR ORAL SUSPENSION",
    "route": "ORAL",
    "substance": "AZITHROMYCIN"
  },
  {
    "form": "CAPSULE",
    "brand": "MAZIT 250 MG CAPSULE",
    "route": "ORAL",
    "substance": "AZITHROMYCIN"
  },
  {
    "form": "POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "brand": "MEASLES VACCINE, LIVE ATTENUATED (FREEZE-DRIED)   POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "route": "SC",
    "substance": "MEASLES VIRUS, NOT LESS THAN 1000 CCID50/0.5ML"
  },
  {
    "form": "POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "brand": "MEASLES, MUMPS AND RUBELLA VACCINE   POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "route": "SC",
    "substance": "MEASLES (NLT 1000 CCID50/DOSE) + MUMPS (NLT 5000 CCID50/DOSE) + RUBELLA (NLT 1000 CCID50/DOSE) LIVE ATTENUATED (FREEZE DRIED) VACCINE"
  },
  {
    "form": "TABLET",
    "brand": "MEBAGEN 135 MG TABLET",
    "route": "ORAL",
    "substance": "MEBEVERINE HCL"
  },
  {
    "form": "CAPSULE",
    "brand": "MEBAGEN SR 200 MG CAPSULE",
    "route": "ORAL",
    "substance": "MEBEVERINE HCL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "MEBETALIN 135 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "MEBEVERINE HCL"
  },
  {
    "form": "OINTMENT",
    "brand": "MEBO 0.25 % OINTMENT",
    "route": "TOPICAL",
    "substance": "B-SITOSTEROL"
  },
  {
    "form": "OINTMENT",
    "brand": "MEBO-HERBAL 0.25 % OINTMENT",
    "route": "TOPICAL",
    "substance": "B-SITOSTEROL"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "MECEN 100 MG/ML SOLUTION FOR INJECTION",
    "route": "IV",
    "substance": "MESNA"
  },
  {
    "form": "POWDER FOR ORAL SUSPENSION",
    "brand": "MEDACEF 125 MG/5ML POWDER FOR ORAL SUSPENSION",
    "route": "ORAL",
    "substance": "CEFACLOR"
  },
  {
    "form": "POWDER FOR ORAL SUSPENSION",
    "brand": "MEDACEF 250 MG/5ML POWDER FOR ORAL SUSPENSION",
    "route": "ORAL",
    "substance": "CEFACLOR"
  },
  {
    "form": "TOPICAL SOLUTION",
    "brand": "MEDACIN T 1 % TOPICAL SOLUTION",
    "route": "TOPICAL",
    "substance": "CLINDAMYCIN PHOSPHATE"
  },
  {
    "form": "ORAL SUSPENSION",
    "brand": "MEDAFEN 100 MG/5ML ORAL SUSPENSION",
    "route": "ORAL",
    "substance": "IBUPROFEN"
  },
  {
    "form": "SYRUP",
    "brand": "MEDAMOL 120 MG/5ML SYRUP",
    "route": "ORAL",
    "substance": "PARACETAMOL"
  },
  {
    "form": "POWDER FOR SOLUTION FOR INJECTION/INFUSION",
    "brand": "MEDAXONUM 1 G POWDER FOR SOLUTION FOR INJECTION/INFUSION",
    "route": "IV/IM",
    "substance": "CEFTRIAXONE SODIUM"
  },
  {
    "form": "ORAL SOLUTION",
    "brand": "MEDLICET ORAL SOLUTION 5 MG/5ML ORAL SOLUTION",
    "route": "ORAL",
    "substance": "CETIRIZINE DIHYDROCHLORIDE"
  },
  {
    "form": "CREAM",
    "brand": "MEDODERMONE 0.05 % W/W CREAM",
    "route": "TOPICAL",
    "substance": "CLOBETASOL PROPIONATE"
  },
  {
    "form": "OINTMENT",
    "brand": "MEDODERMONE 0.05 % W/W OINTMENT",
    "route": "TOPICAL",
    "substance": "CLOBETASOL PROPIONATE"
  },
  {
    "form": "CAPSULE",
    "brand": "MEDOLEXIN 500 MG CAPSULE",
    "route": "ORAL",
    "substance": "CEFALEXIN MONOHYDRATE"
  },
  {
    "form": "ELIXIR",
    "brand": "MEDOVENT 15 MG/5ML ELIXIR",
    "route": "ORAL",
    "substance": "AMBROXOL HCL"
  },
  {
    "form": "TABLET",
    "brand": "MEDOVENT 30 MG TABLET",
    "route": "ORAL",
    "substance": "AMBROXOL HCL"
  },
  {
    "form": "TABLET",
    "brand": "MEDROL 4 MG TABLET",
    "route": "ORAL",
    "substance": "METHYLPREDNISOLONE"
  },
  {
    "form": "CREAM",
    "brand": "MEDVIROX 50 MG/G CREAM",
    "route": "TOPICAL",
    "substance": "ACYCLOVIR"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "MEFEX 500 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "MEFENAMIC ACID"
  },
  {
    "form": "POWDER FOR ORAL SUSPENSION",
    "brand": "MEGAMOX 156 MG/5ML POWDER FOR ORAL SUSPENSION",
    "route": "ORAL",
    "substance": "AMOXICILLIN + CLAVULANIC ACID"
  },
  {
    "form": "POWDER FOR ORAL SUSPENSION",
    "brand": "MEGAMOX 312 MG/5ML POWDER FOR ORAL SUSPENSION",
    "route": "ORAL",
    "substance": "AMOXICILLIN + CLAVULANIC ACID"
  },
  {
    "form": "TABLET",
    "brand": "MEGAMOX 375 MG TABLET",
    "route": "ORAL",
    "substance": "AMOXICILLIN + CLAVULANIC ACID"
  },
  {
    "form": "TABLET",
    "brand": "MEGAMOX 625 MG TABLET",
    "route": "ORAL",
    "substance": "AMOXICILLIN + CLAVULANIC ACID"
  },
  {
    "form": "POWDER FOR SOLUTION FOR INJECTION/INFUSION",
    "brand": "MEGION 1 G POWDER FOR SOLUTION FOR INJECTION/INFUSION",
    "route": "IV/IM",
    "substance": "CEFTRIAXONE SODIUM"
  },
  {
    "form": "POWDER FOR CONCENTRATE FOR SOLUTION",
    "brand": "MEGMENTO 100 MG POWDER FOR CONCENTRATE FOR SOLUTION",
    "route": "IV",
    "substance": "MICAFUNGIN SODIUM"
  },
  {
    "form": "POWDER FOR CONCENTRATE FOR SOLUTION",
    "brand": "MEGMENTO 50 MG POWDER FOR CONCENTRATE FOR SOLUTION",
    "route": "IV",
    "substance": "MICAFUNGIN SODIUM"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "MEIACT 200 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "CEFDITOREN PIVOXIL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "MEKTOVI 15 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "BINIMETINIB"
  },
  {
    "form": "EXTENDED-RELEASE TABLET",
    "brand": "MELLITOFIX TRIO 10 /5/1000 MG EXTENDED-RELEASE TABLET",
    "route": "ORAL",
    "substance": "EMPAGLIFLOZIN + LINAGLIPTIN + METFORMIN HCL"
  },
  {
    "form": "EXTENDED-RELEASE TABLET",
    "brand": "MELLITOFIX TRIO 25/5/1000 MG EXTENDED-RELEASE TABLET",
    "route": "ORAL",
    "substance": "EMPAGLIFLOZIN + LINAGLIPTIN + METFORMIN HCL"
  },
  {
    "form": "TABLET",
    "brand": "MELOX 15 MG TABLET",
    "route": "ORAL",
    "substance": "MELOXICAM"
  },
  {
    "form": "TABLET",
    "brand": "MELOX 7.5 MG TABLET",
    "route": "ORAL",
    "substance": "MELOXICAM"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "MEMAXIA 10 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "MEMANTINE HCL"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "MENFIVE   SOLUTION FOR INJECTION",
    "route": "IM",
    "substance": "1 DOSE: MENINGOCOCCAL (GROUPS A, C, Y, W, X), TETANUS TOXOID AND CRM197 CONJUGATE VACCINE: EACH 0.5ML DOSE CONTAINS 5MCG EACH OF MENINGOCOCCAL A, C, Y, W AND X POLYSACCHARIDE CONJUGATED TO A CARRIER PROTEIN. A AND X POLYSACCHARIDES ARE CONJUGATED TO PURIFIED TETANUS TOXOID (TT) AND THE SEROGROUP C, W, AND Y POLYSACCHARIDES ARE CONJUGATED TO RECOMBINANT CRM197."
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "MENFIVE   SOLUTION FOR INJECTION",
    "route": "IM",
    "substance": "5 DOSES: MENINGOCOCCAL (GROUPS A, C, Y, W, X), TETANUS TOXOID AND CRM197 CONJUGATE VACCINE: EACH 0.5ML DOSE CONTAINS 5MCG EACH OF MENINGOCOCCAL A, C, Y, W AND X POLYSACCHARIDE CONJUGATED TO A CARRIER PROTEIN. A AND X POLYSACCHARIDES ARE CONJUGATED TO PURIFIED TETANUS TOXOID (TT) AND THE SEROGROUP C, W, AND Y POLYSACCHARIDES ARE CONJUGATED TO RECOMBINANT CRM197."
  },
  {
    "form": "POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "brand": "MENOPUR 1200 IU POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "route": "SC",
    "substance": "MENOTROPHIN (FSH & LH)"
  },
  {
    "form": "POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "brand": "MENOPUR 600 IU POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "route": "IM/SC",
    "substance": "MENOTROPHIN (FSH & LH)"
  },
  {
    "form": "POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "brand": "MENOPUR 75 IU POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "route": "IM/SC",
    "substance": "MENOTROPHIN HP"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "MENQUADFI   SOLUTION FOR INJECTION",
    "route": "IM",
    "substance": "MENINGOCOCCAL (GROUPS A, C, Y, W) CONJUGATE VACCINE: EACH 0.5ML DOSE CONTAINS 10MCG EACH OF MENINGOCOCCAL A, C, Y AND W POLYSACCHARIDE ANTIGENS CONJUGATED TO APPROXIMATELY 55MCG TETANUS TOXOID PROTEIN CARRIER."
  },
  {
    "form": "SYRUP",
    "brand": "MENTEX 12.5/15/30 MG/5ML SYRUP",
    "route": "ORAL",
    "substance": "DIPHENHYDRAMINE HCL + DEXTROMETHORPHAN HYDROBROMIDE + PSEUDOEPHEDRINE HCL"
  },
  {
    "form": "POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "brand": "MERIONAL 150 IU POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "route": "IM/SC",
    "substance": "HUMAN MENOPAUSAL GONADOTROPIN"
  },
  {
    "form": "POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "brand": "MERIONAL 75 IU POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "route": "IM/SC",
    "substance": "HUMAN MENOPAUSAL GONADOTROPIN"
  },
  {
    "form": "POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "brand": "MERIONAL HG  900 IU POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "route": "IM/SC",
    "substance": "HUMAN MENOPAUSAL GONADOTROPIN"
  },
  {
    "form": "POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "brand": "MERIONAL HG 150 IU POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "route": "IM/SC",
    "substance": "HUMAN MENOPAUSAL GONADOTROPIN"
  },
  {
    "form": "POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "brand": "MERIONAL HG 75 IU POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "route": "IM/SC",
    "substance": "HUMAN MENOPAUSAL GONADOTROPIN"
  },
  {
    "form": "POWDER FOR SOLUTION FOR INJECTION/INFUSION",
    "brand": "MEROLAB 1 G POWDER FOR SOLUTION FOR INJECTION/INFUSION",
    "route": "IV",
    "substance": "MEROPENEM"
  },
  {
    "form": "POWDER FOR SOLUTION FOR INJECTION/INFUSION",
    "brand": "MEROLAB 500 MG POWDER FOR SOLUTION FOR INJECTION/INFUSION",
    "route": "IV",
    "substance": "MEROPENEM"
  },
  {
    "form": "POWDER FOR SOLUTION FOR INJECTION/INFUSION",
    "brand": "MERONEM 1 G POWDER FOR SOLUTION FOR INJECTION/INFUSION",
    "route": "IV",
    "substance": "MEROPENEM TRIHYDRATE"
  },
  {
    "form": "POWDER FOR SOLUTION FOR INJECTION/INFUSION",
    "brand": "MERONEM 500 MG POWDER FOR SOLUTION FOR INJECTION/INFUSION",
    "route": "IV",
    "substance": "MEROPENEM TRIHYDRATE"
  },
  {
    "form": "POWDER FOR SOLUTION FOR INJECTION/INFUSION",
    "brand": "MEROPENEM 1 G POWDER FOR SOLUTION FOR INJECTION/INFUSION",
    "route": "IV",
    "substance": "MEROPENEM TRIHYDRATE"
  },
  {
    "form": "POWDER FOR SOLUTION FOR INJECTION/INFUSION",
    "brand": "MEROPENEM 500 MG POWDER FOR SOLUTION FOR INJECTION/INFUSION",
    "route": "IV",
    "substance": "MEROPENEM TRIHYDRATE"
  },
  {
    "form": "POWDER FOR SOLUTION FOR INJECTION/INFUSION",
    "brand": "MEROPENEM KABI 1 G POWDER FOR SOLUTION FOR INJECTION/INFUSION",
    "route": "IV",
    "substance": "MEROPENEM TRIHYDRATE"
  },
  {
    "form": "POWDER FOR SOLUTION FOR INJECTION/INFUSION",
    "brand": "MEROPENEM KABI 500 MG POWDER FOR SOLUTION FOR INJECTION/INFUSION",
    "route": "IV",
    "substance": "MEROPENEM TRIHYDRATE"
  },
  {
    "form": "POWDER FOR SOLUTION FOR INJECTION/INFUSION",
    "brand": "MEROZAN 1 G POWDER FOR SOLUTION FOR INJECTION/INFUSION",
    "route": "IV",
    "substance": "MEROPENEM TRIHYDRATE"
  },
  {
    "form": "POWDER FOR SOLUTION FOR INJECTION/INFUSION",
    "brand": "MEROZAN 500 MG POWDER FOR SOLUTION FOR INJECTION/INFUSION",
    "route": "IV",
    "substance": "MEROPENEM TRIHYDRATE"
  },
  {
    "form": "CREAM",
    "brand": "MESONE 0.1 % CREAM",
    "route": "TOPICAL",
    "substance": "MOMETASONE FUROATE"
  },
  {
    "form": "POWDER FOR SOLUTION FOR INJECTION",
    "brand": "MESPORIN-1000 IM 1000 MG POWDER FOR SOLUTION FOR INJECTION",
    "route": "IM",
    "substance": "CEFTRIAXONE SODIUM"
  },
  {
    "form": "POWDER FOR SOLUTION FOR INJECTION",
    "brand": "MESPORIN-1000 IV 1000 MG POWDER FOR SOLUTION FOR INJECTION",
    "route": "IV",
    "substance": "CEFTRIAXONE SODIUM"
  },
  {
    "form": "POWDER FOR SOLUTION FOR INJECTION",
    "brand": "MESPORIN-500 IM 500 MG POWDER FOR SOLUTION FOR INJECTION",
    "route": "IM",
    "substance": "CEFTRIAXONE SODIUM"
  },
  {
    "form": "SUGAR COATED TABLET",
    "brand": "MESTINON 60 MG SUGAR COATED TABLET",
    "route": "ORAL",
    "substance": "PYRIDOSTIGMINE BROMIDE"
  },
  {
    "form": "POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "brand": "METALYSE 10000 UNITS POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "route": "IV",
    "substance": "TENECTEPLASE"
  },
  {
    "form": "CREAM",
    "brand": "METAZ 0.1 % W/W CREAM",
    "route": "TOPICAL",
    "substance": "MOMETASONE FUROATE"
  },
  {
    "form": "OINTMENT",
    "brand": "METAZ 0.1 % W/W OINTMENT",
    "route": "TOPICAL",
    "substance": "MOMETASONE FUROATE"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "METHERGIN 0.2 MG/ML SOLUTION FOR INJECTION",
    "route": "IV/IM/SC",
    "substance": "METHYLERGOMETRINE MALEATE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "METHOTREXATE 2.5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "METHOTREXATE"
  },
  {
    "form": "SUGAR COATED TABLET",
    "brand": "METHYCOBAL 500 MCG SUGAR COATED TABLET",
    "route": "ORAL",
    "substance": "MECOBALAMIN"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "METHYCOBAL 500 MCG/ML SOLUTION FOR INJECTION",
    "route": "IV/IM",
    "substance": "MECOBALAMIN"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "METIBLO 50 MG/5ML SOLUTION FOR INJECTION",
    "route": "IV",
    "substance": "METHYLTHIONINIUM CHLORIDE HYDRATE"
  },
  {
    "form": "TABLET",
    "brand": "METOFLEX 750 MG TABLET",
    "route": "ORAL",
    "substance": "METHOCARBAMOL"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "METOGRAMIDE 10 MG/2ML SOLUTION FOR INJECTION",
    "route": "IV/IM",
    "substance": "METOCLOPRAMIDE HCL"
  },
  {
    "form": "TABLET",
    "brand": "METPLITIN 100 MG TABLET",
    "route": "ORAL",
    "substance": "SITAGLIPTIN PHOSPHATE"
  },
  {
    "form": "TABLET",
    "brand": "METPLITIN 50 MG TABLET",
    "route": "ORAL",
    "substance": "SITAGLIPTIN PHOSPHATE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "METPLITIN M 50/1000 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "SITAGLIPTIN PHOSPHATE + METFORMIN HCL"
  },
  {
    "form": "SOLUTION FOR INFUSION",
    "brand": "METRID 0.5 % W/V SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "METRONIDAZOLE"
  },
  {
    "form": "SOLUTION FOR INFUSION",
    "brand": "METRONIDAZOLE 500 MG/100ML SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "METRONIDAZOLE"
  },
  {
    "form": "SOLUTION FOR INFUSION",
    "brand": "METRONIDAZOLE B. BRAUN 5 MG/ML SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "METRONIDAZOLE"
  },
  {
    "form": "SOLUTION FOR INFUSION",
    "brand": "METRONIDAZOLE INFUSION 500 MG/100ML SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "METRONIDAZOLE"
  },
  {
    "form": "SOLUTION FOR INFUSION",
    "brand": "METROSOL 500 MG/100ML SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "METRONIDAZOLE"
  },
  {
    "form": "EXTENDED RELEASE TABLET",
    "brand": "METTA SR 500 MG EXTENDED RELEASE TABLET",
    "route": "ORAL",
    "substance": "METFORMIN HCL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "MEVA 135 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "MEBEVERINE HCL"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "MIACIN 500 MG/2ML SOLUTION FOR INJECTION",
    "route": "IV/IM",
    "substance": "AMIKACIN SULFATE"
  },
  {
    "form": "POWDER FOR SOLUTION FOR INJECTION",
    "brand": "MIBZO 3.5 MG POWDER FOR SOLUTION FOR INJECTION",
    "route": "IV/SC",
    "substance": "BORTEZOMIB (AS MANNITOL BORONIC ESTER)"
  },
  {
    "form": "TABLET",
    "brand": "MICARDIS 40 MG TABLET",
    "route": "ORAL",
    "substance": "TELMISARTAN"
  },
  {
    "form": "TABLET",
    "brand": "MICARDIS 80 MG TABLET",
    "route": "ORAL",
    "substance": "TELMISARTAN"
  },
  {
    "form": "TABLET",
    "brand": "MICARDIS PLUS 12.5/40 MG TABLET",
    "route": "ORAL",
    "substance": "HYDROCHLOROTHIAZIDE + TELMISARTAN"
  },
  {
    "form": "TABLET",
    "brand": "MICARDIS PLUS 12.5/80 MG TABLET",
    "route": "ORAL",
    "substance": "HYDROCHLOROTHIAZIDE + TELMISARTAN"
  },
  {
    "form": "TABLET",
    "brand": "MICARDIS PLUS 25/80 MG TABLET",
    "route": "ORAL",
    "substance": "HYDROCHLOROTHIAZIDE + TELMISARTAN"
  },
  {
    "form": "SUPPOSITORY",
    "brand": "MICOBAN 100 MG SUPPOSITORY",
    "route": "VAGINAL",
    "substance": "MICONAZOLE NITRATE"
  },
  {
    "form": "CREAM",
    "brand": "MICOCORT CREAM 20 +10 MG/G CREAM",
    "route": "TOPICAL",
    "substance": "HYDROCORTISONE + MICONAZOL NITRATE"
  },
  {
    "form": "CUTANEOUS POWDER",
    "brand": "MICONAZ 0.4 G/20G CUTANEOUS POWDER",
    "route": "TOPICAL",
    "substance": "MICONAZOLE NITRATE"
  },
  {
    "form": "CREAM",
    "brand": "MICONAZ 2 % CREAM",
    "route": "TOPICAL",
    "substance": "MICONAZOLE NITRATE"
  },
  {
    "form": "OVULES",
    "brand": "MICOVER 200 MG OVULES",
    "route": "VAGINAL",
    "substance": "MICONAZOLE NITRATE"
  },
  {
    "form": "OVULES",
    "brand": "MICOVER 400 MG OVULES",
    "route": "VAGINAL",
    "substance": "MICONAZOLE NITRATE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "MICROMOX 400 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "MOXIFLOXACIN"
  },
  {
    "form": "COATED TABLET",
    "brand": "MICTONORM 5 MG COATED TABLET",
    "route": "ORAL",
    "substance": "PROPIVERINE HCl"
  },
  {
    "form": "MODIFIED RELEASE CAPSULE",
    "brand": "MICTONORM XL 30 MG MODIFIED RELEASE CAPSULE",
    "route": "ORAL",
    "substance": "PROPIVERINE HCl"
  },
  {
    "form": "MODIFIED RELEASE CAPSULE",
    "brand": "MICTONORM XL 45 MG MODIFIED RELEASE CAPSULE",
    "route": "ORAL",
    "substance": "PROPIVERINE HCl"
  },
  {
    "form": "SOLUTION FOR INJECTION/INFUSION",
    "brand": "MIDAZOLAM KALCEKS 5 MG/ML SOLUTION FOR INJECTION/INFUSION",
    "route": "IV/IM",
    "substance": "MIDAZOLAM"
  },
  {
    "form": "CAPSULE",
    "brand": "MIGRANERTON 500/5 MG CAPSULE",
    "route": "ORAL",
    "substance": "PARACETAMOL + METOCLOPRAMIDE HCL"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "MIKACIN 100 MG/2ML SOLUTION FOR INJECTION",
    "route": "IV/IM",
    "substance": "AMIKACIN SULFATE"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "MIKACIN 500 MG/2ML SOLUTION FOR INJECTION",
    "route": "IV/IM",
    "substance": "AMIKACIN SULFATE"
  },
  {
    "form": "CREAM",
    "brand": "MIKOSTAT 100000 IU/G CREAM",
    "route": "TOPICAL",
    "substance": "NYSTATIN"
  },
  {
    "form": "ORAL SUSPENSION",
    "brand": "MIKOSTAT 100000 IU/ML ORAL SUSPENSION",
    "route": "ORAL",
    "substance": "NYSTATIN"
  },
  {
    "form": "CREAM",
    "brand": "MIKOZAL 20 MG/G CREAM",
    "route": "TOPICAL",
    "substance": "MICONAZOLE NITRATE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "MIMPARA 30 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "CINACALCET HCL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "MIMPARA 60 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "CINACALCET HCL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "MIMPARA 90 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "CINACALCET HCL"
  },
  {
    "form": "EYE DROPS",
    "brand": "MINIMS CYCLOPENTOLATE HCL 0.5 % EYE DROPS",
    "route": "OPHTHALMIC",
    "substance": "CYCLOPENTOLATE HCL"
  },
  {
    "form": "EYE DROPS",
    "brand": "MINIMS CYCLOPENTOLATE HCL 1 % EYE DROPS",
    "route": "OPHTHALMIC",
    "substance": "CYCLOPENTOLATE HCL"
  },
  {
    "form": "EYE DROPS",
    "brand": "MINIMS FLUORESCEIN SODIUM 2 % EYE DROPS",
    "route": "OPHTHALMIC",
    "substance": "FLUORESCEIN SODIUM"
  },
  {
    "form": "EYE DROPS",
    "brand": "MINIMS LIDOCAINE HCL & FLUORESCEIN SODIUM 4/0.25 % EYE DROPS",
    "route": "OPHTHALMIC",
    "substance": "LIDOCAINE HCL + FLUORESCEIN SODIUM"
  },
  {
    "form": "EYE DROPS",
    "brand": "MINIMS OXYBUPROCAINE HCL 0.4 % EYE DROPS",
    "route": "OPHTHALMIC",
    "substance": "OXYBUPROCAINE HCL"
  },
  {
    "form": "EYE DROPS",
    "brand": "MINIMS PHENYLEPHRINE HCL 10 % EYE DROPS",
    "route": "OPHTHALMIC",
    "substance": "PHENYLEPHRINE HCL"
  },
  {
    "form": "EYE DROPS",
    "brand": "MINIMS PHENYLEPHRINE HCL 2.5 % EYE DROPS",
    "route": "OPHTHALMIC",
    "substance": "PHENYLEPHRINE HCL"
  },
  {
    "form": "EYE DROPS SOLUTION",
    "brand": "MINIMS POVIDONE IODINE 5 % EYE DROPS SOLUTION",
    "route": "OPHTHALMIC",
    "substance": "IODINATED POVIDONE"
  },
  {
    "form": "EYE DROPS",
    "brand": "MINIMS TETRACAINE HCL 1 % EYE DROPS",
    "route": "OPHTHALMIC",
    "substance": "TETRACAINE HCL"
  },
  {
    "form": "EYE DROPS",
    "brand": "MINIMS TROPICAMIDE 1 % EYE DROPS",
    "route": "OPHTHALMIC",
    "substance": "TROPICAMIDE"
  },
  {
    "form": "TABLET",
    "brand": "MINIRIN 0.2 MG TABLET",
    "route": "ORAL",
    "substance": "DESMOPRESSIN ACETATE"
  },
  {
    "form": "NASAL SPRAY",
    "brand": "MINIRIN 10 MCG/DOSE NASAL SPRAY",
    "route": "NASAL",
    "substance": "DESMOPRESSIN ACETATE"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "MINIRIN 4 MCG/ML SOLUTION FOR INJECTION",
    "route": "IV/IM/SC",
    "substance": "DESMOPRESSIN ACETATE"
  },
  {
    "form": "TABLET",
    "brand": "MINIRIN MELT 120 MCG TABLET",
    "route": "ORAL",
    "substance": "DESMOPRESSIN ACETATE"
  },
  {
    "form": "TABLET",
    "brand": "MINIRIN MELT 60 MCG TABLET",
    "route": "ORAL",
    "substance": "DESMOPRESSIN ACETATE"
  },
  {
    "form": "CAPSULE",
    "brand": "MINISEC 20 MG CAPSULE",
    "route": "ORAL",
    "substance": "OMEPRAZOLE"
  },
  {
    "form": "PODER FOR SOLUTION FOR INFUSION",
    "brand": "MINISEC 40 MG PODER FOR SOLUTION FOR INFUSION",
    "route": "",
    "substance": "OMEPRAZOLE"
  },
  {
    "form": "POWDER FOR CONCENTRATE FOR SOLUTION FOR INFUSION",
    "brand": "MINJUVI 200 MG  POWDER FOR CONCENTRATE FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "TAFASITAMAB"
  },
  {
    "form": "CAPSULE",
    "brand": "MINOCET  300 MG CAPSULE",
    "route": "ORAL",
    "substance": "CEFDINIR"
  },
  {
    "form": "ORAL GEL",
    "brand": "MIRAGEL  2 % ORAL GEL",
    "route": "ORAL",
    "substance": "MICONAZOLE"
  },
  {
    "form": "POWDER FOR INJECTION",
    "brand": "MIRAN 1 G POWDER FOR INJECTION",
    "route": "IV",
    "substance": "MEROPENEM"
  },
  {
    "form": "POWDER FOR INFUSION",
    "brand": "MIRAZITH 500 MG POWDER FOR INFUSION",
    "route": "IV",
    "substance": "AZITHROMYCIN AS DIHYDRATE"
  },
  {
    "form": "SOLUTION FOR INJECTION IN PRE-FILLED SYRINGE",
    "brand": "MIRCERA 100 MCG/0.3ML SOLUTION FOR INJECTION IN PRE-FILLED SYRINGE",
    "route": "IV/SC",
    "substance": "METHOXY POLYETHYLENE GLYCOL-EPOETIN BETA"
  },
  {
    "form": "SOLUTION FOR INJECTION IN PRE-FILLED SYRINGE",
    "brand": "MIRCERA 150 MCG/0.3ML SOLUTION FOR INJECTION IN PRE-FILLED SYRINGE",
    "route": "IV/SC",
    "substance": "METHOXY POLYETHYLENE GLYCOL-EPOETIN BETA"
  },
  {
    "form": "SOLUTION FOR INJECTION IN PRE-FILLED SYRINGE",
    "brand": "MIRCERA 200 MCG/0.3ML SOLUTION FOR INJECTION IN PRE-FILLED SYRINGE",
    "route": "IV/SC",
    "substance": "METHOXY POLYETHYLENE GLYCOL-EPOETIN BETA"
  },
  {
    "form": "SOLUTION FOR INJECTION IN PRE-FILLED SYRINGE",
    "brand": "MIRCERA 50 MCG/0.3ML SOLUTION FOR INJECTION IN PRE-FILLED SYRINGE",
    "route": "IV/SC",
    "substance": "METHOXY POLYETHYLENE GLYCOL-EPOETIN BETA"
  },
  {
    "form": "SOLUTION FOR INJECTION IN PRE-FILLED SYRINGE",
    "brand": "MIRCERA 75 MCG/0.3ML SOLUTION FOR INJECTION IN PRE-FILLED SYRINGE",
    "route": "IV/SC",
    "substance": "METHOXY POLYETHYLENE GLYCOL-EPOETIN BETA"
  },
  {
    "form": "INTRAUTERINE DELIVERY SYSTEM",
    "brand": "MIRENA INTRAUTERINE SYSTEM 52 MG INTRAUTERINE DELIVERY SYSTEM",
    "route": "VAGINAL",
    "substance": "LEVONORGESTREL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "MIRTAZ 15 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "MIRTAZAPINE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "MIRTAZ 30 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "MIRTAZAPINE"
  },
  {
    "form": "SUSPENSION",
    "brand": "MIXIF 100 MG/5ML SUSPENSION",
    "route": "ORAL",
    "substance": "CEFIXIME"
  },
  {
    "form": "CAPSULE",
    "brand": "MIXIF 200 MG CAPSULE",
    "route": "ORAL",
    "substance": "CEFIXIME"
  },
  {
    "form": "CAPSULE",
    "brand": "MIXIF 400 MG CAPSULE",
    "route": "ORAL",
    "substance": "CEFIXIME"
  },
  {
    "form": "SUSPENSION FOR INJECTION",
    "brand": "MIXTARD 30 100 IU/ML SUSPENSION FOR INJECTION",
    "route": "SC",
    "substance": "INSULIN HUMAN (RDNA)"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "M-KAST 10 10 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "MONTELUKAST SODIUM"
  },
  {
    "form": "CHEWABLE TABLET",
    "brand": "M-KAST 4 4 MG CHEWABLE TABLET",
    "route": "ORAL",
    "substance": "MONTELUKAST SODIUM"
  },
  {
    "form": "CHEWABLE TABLET",
    "brand": "M-KAST 5 5 MG CHEWABLE TABLET",
    "route": "ORAL",
    "substance": "MONTELUKAST SODIUM"
  },
  {
    "form": "POWDER AND SOLVENT FOR SUSPENSION FOR INJECTION",
    "brand": "M-M-R II VACCINE  ML POWDER AND SOLVENT FOR SUSPENSION FOR INJECTION",
    "route": "SC",
    "substance": "MEASLES (NLT 1000 CCID50/DOSE) LIVE ATTENUATED+ MUMPS (NLT 12500 CCID50/DOSE) LIVE ATTENUATED+ RUBELLA (NLT 1000 CCID50/DOSE) LIVE ATTENUATED"
  },
  {
    "form": "TABLET",
    "brand": "MOBIC 15 MG TABLET",
    "route": "ORAL",
    "substance": "MELOXICAM"
  },
  {
    "form": "TABLET",
    "brand": "MOBIC 7.5 MG TABLET",
    "route": "ORAL",
    "substance": "MELOXICAM"
  },
  {
    "form": "CAPSULE",
    "brand": "MOCILIN 500 MG CAPSULE",
    "route": "ORAL",
    "substance": "AMOXICILLIN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "MODLIP-10 10 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ATORVASTATIN CALCIUM TRIHYDRATE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "MODLIP-20 20 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ATORVASTATIN CALCIUM TRIHYDRATE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "MODURETIC 5/50 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "AMILORIDE HCL + HYDROCHLOROTHIAZIDE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "MOFETAB 500 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "MYCOPHENOLATE MOFETIL"
  },
  {
    "form": "SOLUTION FOR INFUSION",
    "brand": "MOFLOXINE  400 MG/250 ML SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "MOXIFLOXACIN"
  },
  {
    "form": "NASAL SPRAY",
    "brand": "MOMATE NASAL SPRAY 50 MCG/SPRAY NASAL SPRAY",
    "route": "NASAL",
    "substance": "MOMETASONE FUROATE MONOHYDRATE"
  },
  {
    "form": "CHEWABLE TABLET",
    "brand": "MOMINT 100 MG CHEWABLE TABLET",
    "route": "ORAL",
    "substance": "SILDENAFIL CITRATE"
  },
  {
    "form": "CHEWABLE TABLET",
    "brand": "MOMINT 50 MG CHEWABLE TABLET",
    "route": "ORAL",
    "substance": "SILDENAFIL CITRATE"
  },
  {
    "form": "CAPSULE",
    "brand": "MON.IYOT-131 0.37-7400 MBQ CAPSULE",
    "route": "ORAL",
    "substance": "SODIUM IODIDE I-131"
  },
  {
    "form": "RADIONUCLIDE GENERATOR",
    "brand": "MON.TEK 99MO/99MTC 5-50 GBQ RADIONUCLIDE GENERATOR",
    "route": "IV/OPHTHALMIC",
    "substance": "SODIUM MOLYBDATE + SODIUM PERTECHNETATE"
  },
  {
    "form": "POWDER FOR SOLUTION FOR INJECTION/INFUSION",
    "brand": "MONOCLOX 250 MG POWDER FOR SOLUTION FOR INJECTION/INFUSION",
    "route": "IV",
    "substance": "CLOXACILLIN SODIUM"
  },
  {
    "form": "POWDER FOR SOLUTION FOR INJECTION/INFUSION",
    "brand": "MONOCLOX 500 MG POWDER FOR SOLUTION FOR INJECTION/INFUSION",
    "route": "IV",
    "substance": "CLOXACILLIN SODIUM"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "MONTAS 10 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "MONTELUKAST SODIUM"
  },
  {
    "form": "CHEWABLE TABLET",
    "brand": "MONTAS 4 MG CHEWABLE TABLET",
    "route": "ORAL",
    "substance": "MONTELUKAST SODIUM"
  },
  {
    "form": "CHEWABLE TABLET",
    "brand": "MONTAS 5 MG CHEWABLE TABLET",
    "route": "ORAL",
    "substance": "MONTELUKAST SODIUM"
  },
  {
    "form": "TABLET",
    "brand": "MONTEZ 10 10 MG TABLET",
    "route": "ORAL",
    "substance": "MONTELUKAST SODIUM"
  },
  {
    "form": "PAEDIATRIC CHEWABLE TABLET",
    "brand": "MONTEZ 5 5 MG PAEDIATRIC CHEWABLE TABLET",
    "route": "ORAL",
    "substance": "MONTELUKAST SODIUM"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "MONTY 10 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "MONTELUKAST SODIUM"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "MONURI 14 14 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "TERIFLUNOMIDE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "MOQUIN 400 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "MOXIFLOXACIN HYDROCHLORIDE"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "MORPHINE HYDROCHLORIDE KALCEKS  10 MG/ML SOLUTION FOR INJECTION",
    "route": "IV/IM/SC/INTRATHECAL",
    "substance": "MORPHINE HYDROCHLORIDE"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "MORPHINE SULFATE 10 MG/ML SOLUTION FOR INJECTION",
    "route": "IV/IM/SC",
    "substance": "MORPHINE SULFATE"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "MORPHINE SULFATE KALCEKS 10 MG/ML SOLUTION FOR INJECTION",
    "route": "IV/IM/SC",
    "substance": "MORPHINE SULFATE"
  },
  {
    "form": "SUGAR COATED TABLET",
    "brand": "MOSEGOR 0.5 MG SUGAR COATED TABLET",
    "route": "ORAL",
    "substance": "PIZOTIFEN"
  },
  {
    "form": "ORAL SUSPENSION",
    "brand": "MOTILIUM 1 MG/ML ORAL SUSPENSION",
    "route": "ORAL",
    "substance": "DOMPERIDONE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "MOTILIUM 10 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "DOMPERIDONE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "MOTILONE 10 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "DOMPERIDONE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "MOTRINEX 10 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "MONTELUKAST"
  },
  {
    "form": "SOLUTION FOR SUBCUTANEOUS INJECTION",
    "brand": "MOUNJARO 10 MG/0.5ML SOLUTION FOR SUBCUTANEOUS INJECTION",
    "route": "SC",
    "substance": "TIRZEPATIDE"
  },
  {
    "form": "SOLUTION FOR SUBCUTANEOUS INJECTION",
    "brand": "MOUNJARO 12.5 MG/0.5ML SOLUTION FOR SUBCUTANEOUS INJECTION",
    "route": "SC",
    "substance": "TIRZEPATIDE"
  },
  {
    "form": "SOLUTION FOR SUBCUTANEOUS INJECTION",
    "brand": "MOUNJARO 15 MG/0.5ML SOLUTION FOR SUBCUTANEOUS INJECTION",
    "route": "SC",
    "substance": "TIRZEPATIDE"
  },
  {
    "form": "SOLUTION FOR SUBCUTANEOUS INJECTION",
    "brand": "MOUNJARO 2.5 MG/0.5ML SOLUTION FOR SUBCUTANEOUS INJECTION",
    "route": "SC",
    "substance": "TIRZEPATIDE"
  },
  {
    "form": "SOLUTION FOR SUBCUTANEOUS INJECTION",
    "brand": "MOUNJARO 5 MG/0.5ML SOLUTION FOR SUBCUTANEOUS INJECTION",
    "route": "SC",
    "substance": "TIRZEPATIDE"
  },
  {
    "form": "SOLUTION FOR SUBCUTANEOUS INJECTION",
    "brand": "MOUNJARO 7.5 MG/0.5ML SOLUTION FOR SUBCUTANEOUS INJECTION",
    "route": "SC",
    "substance": "TIRZEPATIDE"
  },
  {
    "form": "SOLUTION FOR SUBCUTANEOUS INJECTION IN A PRE-FILLED PEN",
    "brand": "MOUNJARO KWIKPEN 10 MG/0.6ML SOLUTION FOR SUBCUTANEOUS INJECTION IN A PRE-FILLED PEN",
    "route": "SC",
    "substance": "TIRZEPATIDE"
  },
  {
    "form": "SOLUTION FOR SUBCUTANEOUS INJECTION IN A PRE-FILLED PEN",
    "brand": "MOUNJARO KWIKPEN 12.5 MG/0.6ML SOLUTION FOR SUBCUTANEOUS INJECTION IN A PRE-FILLED PEN",
    "route": "SC",
    "substance": "TIRZEPATIDE"
  },
  {
    "form": "SOLUTION FOR SUBCUTANEOUS INJECTION IN A PRE-FILLED PEN",
    "brand": "MOUNJARO KWIKPEN 15 MG/0.6ML SOLUTION FOR SUBCUTANEOUS INJECTION IN A PRE-FILLED PEN",
    "route": "SC",
    "substance": "TIRZEPATIDE"
  },
  {
    "form": "SOLUTION FOR SUBCUTANEOUS INJECTION IN A PRE-FILLED PEN",
    "brand": "MOUNJARO KWIKPEN 2.5 MG/0.6ML SOLUTION FOR SUBCUTANEOUS INJECTION IN A PRE-FILLED PEN",
    "route": "SC",
    "substance": "TIRZEPATIDE"
  },
  {
    "form": "SOLUTION FOR SUBCUTANEOUS INJECTION IN A PRE-FILLED PEN",
    "brand": "MOUNJARO KWIKPEN 5 MG/0.6ML SOLUTION FOR SUBCUTANEOUS INJECTION IN A PRE-FILLED PEN",
    "route": "SC",
    "substance": "TIRZEPATIDE"
  },
  {
    "form": "SOLUTION FOR SUBCUTANEOUS INJECTION IN A PRE-FILLED PEN",
    "brand": "MOUNJARO KWIKPEN 7.5 MG/0.6ML SOLUTION FOR SUBCUTANEOUS INJECTION IN A PRE-FILLED PEN",
    "route": "SC",
    "substance": "TIRZEPATIDE"
  },
  {
    "form": "POWDER FOR ORAL SOLUTION",
    "brand": "MOVICOL 13.125/0.3507/0.1785/0.0466 G POWDER FOR ORAL SOLUTION",
    "route": "ORAL",
    "substance": "MACROGOL + SODIUM CHLORIDE + SODIUM BICARBONATE + POTASSIUM CHLORIDE"
  },
  {
    "form": "CHEWABLE TABLET",
    "brand": "MOXAL 405/100 MG CHEWABLE TABLET",
    "route": "ORAL",
    "substance": "ALUMINIUM HYDROXIDE + MAGNESIUM HYDROXIDE"
  },
  {
    "form": "ORAL SUSPENSION",
    "brand": "MOXAL 405/100 MG/5ML ORAL SUSPENSION",
    "route": "ORAL",
    "substance": "ALUMINIUM HYDROXIDE + MAGNESIUM HYDROXIDE"
  },
  {
    "form": "CHEWABLE TABLET",
    "brand": "MOXAL PLUS 200/200/25 MG CHEWABLE TABLET",
    "route": "ORAL",
    "substance": "ALUMINIUM HYDROXIDE + MAGNESIUM HYDROXIDE + SIMETHICONE"
  },
  {
    "form": "ORAL SUSPENSION",
    "brand": "MOXAL PLUS 215/80/25 MG/5ML ORAL SUSPENSION",
    "route": "ORAL",
    "substance": "ALUMINIUM HYDROXIDE + MAGNESIUM HYDROXIDE + SIMETHICONE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "MOXICAN 400 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "MOXIFLOXACIN HCL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "MOXICLAV 1 G FILM COATED TABLET",
    "route": "ORAL",
    "substance": "AMOXICILLIN + CLAVULANIC ACID"
  },
  {
    "form": "POWDER FOR ORAL SUSPENSION",
    "brand": "MOXICLAV 156.25 MG/5ML POWDER FOR ORAL SUSPENSION",
    "route": "ORAL",
    "substance": "AMOXICILLIN + CLAVULANIC ACID"
  },
  {
    "form": "POWDER FOR ORAL SUSPENSION",
    "brand": "MOXICLAV 312.5 MG/5ML POWDER FOR ORAL SUSPENSION",
    "route": "ORAL",
    "substance": "AMOXICILLIN + CLAVULANIC ACID"
  },
  {
    "form": "TABLET",
    "brand": "MOXICLAV 375 MG TABLET",
    "route": "ORAL",
    "substance": "AMOXICILLIN + CLAVULANIC ACID"
  },
  {
    "form": "TABLET",
    "brand": "MOXICLAV 625 MG TABLET",
    "route": "ORAL",
    "substance": "AMOXICILLIN + CLAVULANIC ACID"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "MOXIFLOX  400 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "MOXIFLOXACIN"
  },
  {
    "form": "ORAL SUSPENSION",
    "brand": "MOXILEN 125 MG/5ML ORAL SUSPENSION",
    "route": "ORAL",
    "substance": "AMOXICILLIN"
  },
  {
    "form": "ORAL SUSPENSION",
    "brand": "MOXILEN 250 MG/5ML ORAL SUSPENSION",
    "route": "ORAL",
    "substance": "AMOXICILLIN"
  },
  {
    "form": "CAPSULE",
    "brand": "MOXILEN 500 MG CAPSULE",
    "route": "ORAL",
    "substance": "AMOXICILLIN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "MOXIQUIN 400 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "MOXIFLOXACIN"
  },
  {
    "form": "EYE DROPS SOLUTION",
    "brand": "MOXITEC 5 MG/ML EYE DROPS SOLUTION",
    "route": "OPHTHALMIC",
    "substance": "MOXIFLOXACIN HCL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "MOXIVE 400 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "MOXIFLOXACIN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "MOXIWAR 400 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "MOXIFLOXACIN"
  },
  {
    "form": "TABLET",
    "brand": "MST CONTINUS 10 MG TABLET",
    "route": "ORAL",
    "substance": "MORPHINE SULFATE"
  },
  {
    "form": "TABLET",
    "brand": "MST CONTINUS 100 MG TABLET",
    "route": "ORAL",
    "substance": "MORPHINE SULFATE"
  },
  {
    "form": "TABLET",
    "brand": "MST CONTINUS 30 MG TABLET",
    "route": "ORAL",
    "substance": "MORPHINE SULFATE"
  },
  {
    "form": "TABLET",
    "brand": "MST CONTINUS 60 MG TABLET",
    "route": "ORAL",
    "substance": "MORPHINE SULFATE"
  },
  {
    "form": "EXTENDED RELEASE TABLET",
    "brand": "MUCINEX 600 MG EXTENDED RELEASE TABLET",
    "route": "ORAL",
    "substance": "GUAIFENESIN"
  },
  {
    "form": "SYRUP",
    "brand": "MUCOFREE 4 MG/5ML SYRUP",
    "route": "ORAL",
    "substance": "BROMHEXINE HCL"
  },
  {
    "form": "SYRUP",
    "brand": "MUCOLYTE 4 MG/5ML SYRUP",
    "route": "ORAL",
    "substance": "BROMHEXINE HCL"
  },
  {
    "form": "TABLET",
    "brand": "MUCOLYTE 8 MG TABLET",
    "route": "ORAL",
    "substance": "BROMHEXINE HCL"
  },
  {
    "form": "SYRUP",
    "brand": "MUCOPLEXIL 0.33 MG/ML SYRUP",
    "route": "ORAL",
    "substance": "OXOMEMAZINE"
  },
  {
    "form": "SYRUP",
    "brand": "MUCORAM 15 MG/5ML SYRUP",
    "route": "ORAL",
    "substance": "AMBROXOL HCL"
  },
  {
    "form": "SYRUP",
    "brand": "MUCOSOL 250 MG/5ML SYRUP",
    "route": "ORAL",
    "substance": "CARBOCISTEINE"
  },
  {
    "form": "CAPSULE",
    "brand": "MUCOSOL 375 MG CAPSULE",
    "route": "ORAL",
    "substance": "CARBOCISTEINE"
  },
  {
    "form": "SYRUP",
    "brand": "MUCOSOL PEADIATRIC 125 MG/5ML SYRUP",
    "route": "ORAL",
    "substance": "CARBOCISTEINE"
  },
  {
    "form": "TABLET",
    "brand": "MUCOSOLVAN 30 MG TABLET",
    "route": "ORAL",
    "substance": "AMBROXOL HCL"
  },
  {
    "form": "SYRUP",
    "brand": "MUCOSOLVAN 30 MG/5ML SYRUP",
    "route": "ORAL",
    "substance": "AMBROXOL HCL"
  },
  {
    "form": "PROLONGED RELEASE CAPSULE",
    "brand": "MUCOSOLVAN LA 75 MG PROLONGED RELEASE CAPSULE",
    "route": "ORAL",
    "substance": "AMBROXOL HCL"
  },
  {
    "form": "SYRUP",
    "brand": "MUCUM 15 MG/5ML SYRUP",
    "route": "ORAL",
    "substance": "AMBROXOL HCL"
  },
  {
    "form": "TABLET",
    "brand": "MUCUM 30 MG TABLET",
    "route": "ORAL",
    "substance": "AMBROXOL HCL"
  },
  {
    "form": "SOLUTION FOR HAEMODIALYSIS/HAEMOFILTRATION",
    "brand": "MULTIBIC 2 MMOL/L POTASSIUM 2 MMOL/L SOLUTION FOR HAEMODIALYSIS/HAEMOFILTRATION",
    "route": "IV",
    "substance": "SODIUM CHLORIDE 6.136 G/L + SODIUM HYDROGEN CARBONATE 2.940 G/L + CALCIUM CHLORIDE DIHYDRATE 0.2205 G/L + MAGNESIUM CHLORIDE HEXAHYDRATE 0.1017 G/L + GLUCOSE MONOHYDRATE 1.100 G/L + POTASSIUM CHLORIDE 0.1491 G/L"
  },
  {
    "form": "SOLUTION FOR HAEMODIALYSIS/HAEMOFILTRATION",
    "brand": "MULTIBIC 3 MMOL/L POTASSIUM 3 MMOL/L SOLUTION FOR HAEMODIALYSIS/HAEMOFILTRATION",
    "route": "IV",
    "substance": "SODIUM CHLORIDE 6.136 G/L + SODIUM HYDROGEN CARBONATE 2.940 G/L + CALCIUM CHLORIDE DIHYDRATE 0.2205 G/L + MAGNESIUM CHLORIDE HEXAHYDRATE 0.1017 G/L + GLUCOSE MONOHYDRATE 1.100 G/L + POTASSIUM CHLORIDE 0.2237 G/L"
  },
  {
    "form": "SOLUTION FOR HAEMODIALYSIS/HAEMOFILTRATION",
    "brand": "MULTIBIC 4 MMOL/L POTASSIUM 4 MMOL/L SOLUTION FOR HAEMODIALYSIS/HAEMOFILTRATION",
    "route": "IV",
    "substance": "SODIUM CHLORIDE 6.136 G/L + SODIUM HYDROGEN CARBONATE 2.940 G/L + CALCIUM CHLORIDE DIHYDRATE 0.2205 G/L + MAGNESIUM CHLORIDE HEXAHYDRATE 0.1017 G/L + GLUCOSE MONOHYDRATE 1.100  G/L + POTASSIUM CHLORIDE 0.2982 G/L"
  },
  {
    "form": "SOLUTION FOR HAEMODIALYSIS/HAEMOFILTRATION",
    "brand": "MULTIBIC POTASSIUM-FREE   SOLUTION FOR HAEMODIALYSIS/HAEMOFILTRATION",
    "route": "IV",
    "substance": "SODIUM CHLORIDE 6.136 G/L + SODIUM HYDROGEN CARBONATE 2.940 G/L + CALCIUM CHLORIDE DIHYDRATE 0.2205 G/L + MAGNESIUM CHLORIDE HEXAHYDRATE 0.1017 G/L + GLUCOSE MONOHYDRATE 1.100 G/L"
  },
  {
    "form": "SYRUP",
    "brand": "MULTI-SANOSTOL   SYRUP",
    "route": "ORAL",
    "substance": "RETINOL PALMITATE (VIT A) 2400IU/10ML + COLECALCIFEROL (VIT D3) 200IU/10ML + THIAMINE HCL (VIT B1) 2MG/10ML + RIBOFLAVIN (VIT B2) 2MG/10ML + PYRIDOXINE HCL (VIT B6) 1MG/10ML + ASCORBIC ACID 100MG/10ML + ALPHA TOCOPHEROL ACETATE (VIT E) 2MG/10ML + NICOTINAMIDE 10MG/10ML + DEXPANTHENOL 4MG/10ML + CALCIUM GLUCONATE 50MG/10ML + CALCIUM PHOSPHOLACTATE 50MG/10ML"
  },
  {
    "form": "TABLET",
    "brand": "MUSCADOL 35/450  MG TABLET",
    "route": "ORAL",
    "substance": "ORPHENADRINE CITRATE + PARACETAMOL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "MUXAVA 400 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "MOXIFLOXACIN"
  },
  {
    "form": "POWDER FOR SOLUTION FOR INJECTION",
    "brand": "MYBORTE 3.5 MG POWDER FOR SOLUTION FOR INJECTION",
    "route": "IV/SC",
    "substance": "BORTEZOMB"
  },
  {
    "form": "CREAM",
    "brand": "MYCOCORT 0.1/2 % W/W CREAM",
    "route": "TOPICAL",
    "substance": "FLUPREDNIDENE ACETATE + MICONAZOLE NITRATE"
  },
  {
    "form": "CREAM",
    "brand": "MYCOHEAL 2 % CREAM",
    "route": "TOPICAL",
    "substance": "MICONAZOLE NITRATE"
  },
  {
    "form": "ORAL GEL",
    "brand": "MYCOHEAL 20 MG/G ORAL GEL",
    "route": "TOPICAL",
    "substance": "MICONAZOLE NITRATE"
  },
  {
    "form": "VAGINAL CREAM",
    "brand": "MYCOHEAL 20 MG/G VAGINAL CREAM",
    "route": "VAGINAL",
    "substance": "MICONAZOLE NITRATE"
  },
  {
    "form": "SUPPOSITORY",
    "brand": "MYCOHEAL 200 MG SUPPOSITORY",
    "route": "VAGINAL",
    "substance": "MICONAZOLE NITRATE"
  },
  {
    "form": "SUPPOSITORY",
    "brand": "MYCOHEAL 400 MG SUPPOSITORY",
    "route": "VAGINAL",
    "substance": "MICONAZOLE NITRATE"
  },
  {
    "form": "CREAM",
    "brand": "MYCOLESS 2 % CREAM",
    "route": "TOPICAL",
    "substance": "MICONAZOLE NITRATE"
  },
  {
    "form": "CUTANEOUS SPRAY",
    "brand": "MYCORIL 1 % CUTANEOUS SPRAY",
    "route": "TOPICAL",
    "substance": "CLOTRIMAZOLE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "MYDOCALM 150 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "TOLPERISONE HCL"
  },
  {
    "form": "EYE DROPS",
    "brand": "MYDRIACYL 1 % EYE DROPS",
    "route": "OPHTHALMIC",
    "substance": "TROPICAMIDE"
  },
  {
    "form": "GASTRO RESISTANT TABLET",
    "brand": "MYFORTIC 180 MG GASTRO RESISTANT TABLET",
    "route": "ORAL",
    "substance": "MYCOPHENOLIC ACID"
  },
  {
    "form": "GASTRO RESISTANT TABLET",
    "brand": "MYFORTIC 360 MG GASTRO RESISTANT TABLET",
    "route": "ORAL",
    "substance": "MYCOPHENOLIC ACID"
  },
  {
    "form": "TABLET",
    "brand": "MYOGESIC 35/450 MG TABLET",
    "route": "ORAL",
    "substance": "ORPHENADRINE CITRATE + PARACETAMOL"
  },
  {
    "form": "SUGAR COATED TABLET",
    "brand": "MYONAL 50 MG SUGAR COATED TABLET",
    "route": "ORAL",
    "substance": "EPERISONE HCL"
  },
  {
    "form": "POWDER FOR CONCENTRATE FOR SOLUTION FOR INFUSION",
    "brand": "MYOZYME 50 MG POWDER FOR CONCENTRATE FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "ALGLUCOSIDASE ALFA"
  },
  {
    "form": "POWDER FOR SOLUTION FOR INJECTION",
    "brand": "NABOTA 100 UNIT POWDER FOR SOLUTION FOR INJECTION",
    "route": "IM",
    "substance": "CLOSTRIDIUM BOTULINUM TOXIN TYPE A"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "NAJAT 3/0.03 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "DROSPIRENONE + ETHINYLESTRADIOL"
  },
  {
    "form": "EYE DROPS",
    "brand": "NAPHCON-A 3/0.25 MG/ML EYE DROPS",
    "route": "OPHTHALMIC",
    "substance": "NAPHAZOLINE HCL + PHENIRAMINE MALEATE"
  },
  {
    "form": "TABLET",
    "brand": "NAROX 250 MG TABLET",
    "route": "ORAL",
    "substance": "NAPROXEN"
  },
  {
    "form": "TABLET",
    "brand": "NAROX 500 MG TABLET",
    "route": "ORAL",
    "substance": "NAPROXEN"
  },
  {
    "form": "NASAL SPRAY",
    "brand": "NASONEX 0.05 % NASAL SPRAY",
    "route": "NASAL",
    "substance": "MOMETASONE FUROATE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "NATRILIX SR 1.5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "INDAPAMIDE"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "NAUSILEX 50 MG/2ML SOLUTION FOR INJECTION",
    "route": "IM/IV",
    "substance": "ALIZAPRIDE HCL"
  },
  {
    "form": "TABLET",
    "brand": "NEBILET 5 MG TABLET",
    "route": "ORAL",
    "substance": "NEBIVOLOL HYDROCHLORIDE"
  },
  {
    "form": "TABLET",
    "brand": "NEBILOL 5 MG TABLET",
    "route": "ORAL",
    "substance": "NEBIVOLOL"
  },
  {
    "form": "TABLET",
    "brand": "NEBIMAC 5 5 MG TABLET",
    "route": "ORAL",
    "substance": "NEBIVOLOL HYDROCHLORIDE"
  },
  {
    "form": "POWDER FOR SOLUTION FOR INJECTION",
    "brand": "NEGACEF 1 G POWDER FOR SOLUTION FOR INJECTION",
    "route": "IV/IM",
    "substance": "CEFTAZIDIME"
  },
  {
    "form": "CREAM",
    "brand": "NEGAFEN 1 % CREAM",
    "route": "TOPICAL",
    "substance": "TERBINAFINE HCL"
  },
  {
    "form": "TABLET",
    "brand": "NEGAFEN 250 MG TABLET",
    "route": "ORAL",
    "substance": "TERBINAFINE HCL"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "NEIRAXIN B 100/100/1/20 MG/2ML SOLUTION FOR INJECTION",
    "route": "IM",
    "substance": "PYRIDOXINE HCL + THIAMINE HCL + CYANOCOBALAMIN + LIDOCAINE HCL"
  },
  {
    "form": "CAPSULE",
    "brand": "NEO GABA 150 MG CAPSULE",
    "route": "ORAL",
    "substance": "PREGABALIN"
  },
  {
    "form": "CAPSULE",
    "brand": "NEO GABA 75 MG CAPSULE",
    "route": "ORAL",
    "substance": "PREGABALIN"
  },
  {
    "form": "SYRUP",
    "brand": "NEO-BRONCHOPHANE 100/200/1000 MG/100 ML SYRUP",
    "route": "ORAL",
    "substance": "DIPHENHYDRAMINE HCL + OXELADIN CITRATE + GUAIPHENSIN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "NEOCIPRO 500 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "CIPROFLOXACIN"
  },
  {
    "form": "POWDER FOR ORAL SUSPENSION",
    "brand": "NEOCLAV 228.5 MG/5ML POWDER FOR ORAL SUSPENSION",
    "route": "ORAL",
    "substance": "AMOXICILLIN + CLAVULANIC ACID"
  },
  {
    "form": "POWDER FOR ORAL SUSPENSION",
    "brand": "NEOCLAV 457 MG/5ML POWDER FOR ORAL SUSPENSION",
    "route": "ORAL",
    "substance": "AMOXICILLIN + CLAVULANIC ACID"
  },
  {
    "form": "TABLET",
    "brand": "NEODAY 10 MG TABLET",
    "route": "ORAL",
    "substance": "LORATADINE"
  },
  {
    "form": "SYRUP",
    "brand": "NEODAY 5 MG/5ML SYRUP",
    "route": "ORAL",
    "substance": "LORATADINE"
  },
  {
    "form": "EAR/EYE DROPS",
    "brand": "NEODEX 0.1/0.5 % EAR/EYE DROPS",
    "route": "TOPICAL",
    "substance": "DEXAMETHASONE + NEOMYCIN SULFATE"
  },
  {
    "form": "ENTERIC COATED TABLET",
    "brand": "NEOFLAM 50 MG ENTERIC COATED TABLET",
    "route": "ORAL",
    "substance": "DICLOFENAC SODIUM"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "NEOGYL 500 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "METRONIDAZOLE"
  },
  {
    "form": "OINTMENT",
    "brand": "NEO-HEALAR 166.667 MG/G OINTMENT",
    "route": "RECTAL",
    "substance": "LUPINUS ALBUS + VATERIA INDICA + PEPPERMINT OIL + ALOE VERA"
  },
  {
    "form": "SUPPOSITORY",
    "brand": "NEO-HEALAR 181.833 MG SUPPOSITORY",
    "route": "RECTAL",
    "substance": "LUPINUS ALBUS + VATERIA INDICA + PEPPERMINT OIL + ALOE VERA"
  },
  {
    "form": "POWDER FOR ORAL SOLUTION",
    "brand": "NEOLYTE 0.70/0.30/0.58/4 G POWDER FOR ORAL SOLUTION",
    "route": "ORAL",
    "substance": "SODIUM CHLORIDE + POTASSIUM CHLORIDE + SODIUM CITRATE + ANHYDROUS GLUCOSE"
  },
  {
    "form": "POWDER FOR ORAL SOLUTION",
    "brand": "NEOLYTE 1.75/0.75/1.45/10 G POWDER FOR ORAL SOLUTION",
    "route": "ORAL",
    "substance": "SODIUM CHLORIDE + POTASSIUM CHLORIDE + SODIUM CITRATE + ANHYDROUS GLUCOSE"
  },
  {
    "form": "POWDER FOR ORAL SOLUTION",
    "brand": "NEOLYTE 3.50/1.50/2.90/20 G POWDER FOR ORAL SOLUTION",
    "route": "ORAL",
    "substance": "SODIUM CHLORIDE + POTASSIUM CHLORIDE + SODIUM CITRATE + ANHYDROUS GLUCOSE"
  },
  {
    "form": "TABLET",
    "brand": "NEOMERCAZOLE 5 MG TABLET",
    "route": "ORAL",
    "substance": "CARBIMAZOLE"
  },
  {
    "form": "TABLET",
    "brand": "NEOMET 1000 MG TABLET",
    "route": "ORAL",
    "substance": "METFORMIN HCL"
  },
  {
    "form": "TABLET",
    "brand": "NEOMET 500 MG TABLET",
    "route": "ORAL",
    "substance": "METFORMIN HCL"
  },
  {
    "form": "ORAL SUSPENSION",
    "brand": "NEOMOL 120 MG/5ML ORAL SUSPENSION",
    "route": "ORAL",
    "substance": "PARACETAMOL"
  },
  {
    "form": "TABLET",
    "brand": "NEOMOL 500 MG TABLET",
    "route": "ORAL",
    "substance": "PARACETAMOL"
  },
  {
    "form": "TABLET",
    "brand": "NEOMOL CF 500/30/2 MG TABLET",
    "route": "ORAL",
    "substance": "PARACETAMOL + CHLORPHENIRAMINE MALEATE + PSEUDOEPHEDRINE HCL"
  },
  {
    "form": "ORAL SUSPENSION",
    "brand": "NEOMOL PLUS 250 MG/5ML ORAL SUSPENSION",
    "route": "ORAL",
    "substance": "PARACETAMOL"
  },
  {
    "form": "CAPSULE",
    "brand": "NEOMOX 500 MG CAPSULE",
    "route": "ORAL",
    "substance": "AMOXICILLIN"
  },
  {
    "form": "EAR/EYE DROPS",
    "brand": "NEO-POL   EAR/EYE DROPS",
    "route": "OTIC/OPHTHALMIC",
    "substance": "NEOMYCIN SULFATE 3.5MG/ML + POLYMYXIN B SULFATE 16250IU/ML"
  },
  {
    "form": "ORAL SUSPENSION",
    "brand": "NEOPROFEN 100 MG/5ML ORAL SUSPENSION",
    "route": "ORAL",
    "substance": "IBUPROFEN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "NEOPROFEN 400 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "IBUPROFEN"
  },
  {
    "form": "SYRUP",
    "brand": "NEOVENTIL 2 MG/5ML SYRUP",
    "route": "ORAL",
    "substance": "SALBUTAMOL SULFATE"
  },
  {
    "form": "TABLET",
    "brand": "NEOXICAM 15 MG TABLET",
    "route": "ORAL",
    "substance": "MELOXICAM"
  },
  {
    "form": "TABLET",
    "brand": "NEOXICAM 7.5 MG TABLET",
    "route": "ORAL",
    "substance": "MELOXICAM"
  },
  {
    "form": "CUTANEOUS SOLUTION",
    "brand": "NEOXIDIL 2 % CUTANEOUS SOLUTION",
    "route": "TOPICAL",
    "substance": "MINOXIDIL"
  },
  {
    "form": "SOLUTION FOR INJECTION IN PRE-FILLED SYRINGE",
    "brand": "NEPEXTO 25 MG/0.5ML SOLUTION FOR INJECTION IN PRE-FILLED SYRINGE",
    "route": "SC",
    "substance": "ETANERCEPT"
  },
  {
    "form": "SOLUTION FOR INJECTION IN PRE-FILLED PEN",
    "brand": "NEPEXTO 50 MG/ML SOLUTION FOR INJECTION IN PRE-FILLED PEN",
    "route": "SC",
    "substance": "ETANERCEPT"
  },
  {
    "form": "SOLUTION FOR INJECTION IN PRE-FILLED SYRINGE",
    "brand": "NEPEXTO 50 MG/ML SOLUTION FOR INJECTION IN PRE-FILLED SYRINGE",
    "route": "SC",
    "substance": "ETANERCEPT"
  },
  {
    "form": "CAPSULE",
    "brand": "NERVAX 150 MG CAPSULE",
    "route": "ORAL",
    "substance": "PREGABALIN"
  },
  {
    "form": "CAPSULE",
    "brand": "NERVAX 75 MG CAPSULE",
    "route": "ORAL",
    "substance": "PREGABALIN"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "NEULASTIM 6 MG/0.6ML SOLUTION FOR INJECTION",
    "route": "SC",
    "substance": "PEGFILGRASTIM"
  },
  {
    "form": "SOLUTION FOR INJECTION IN PRE-FILLED SYRINGE",
    "brand": "NEUPOGEN 30 MU/0.5ML SOLUTION FOR INJECTION IN PRE-FILLED SYRINGE",
    "route": "IV/SC",
    "substance": "FILGRASTIM"
  },
  {
    "form": "SOLUTION FOR INJECTION IN PRE-FILLED SYRINGE",
    "brand": "NEUPOGEN 48 MU/0.5ML SOLUTION FOR INJECTION IN PRE-FILLED SYRINGE",
    "route": "IV/SC",
    "substance": "FILGRASTIM"
  },
  {
    "form": "TRANSDERMAL PATCH",
    "brand": "NEUPRO 2 MG/24HRS TRANSDERMAL PATCH",
    "route": "TOPICAL",
    "substance": "ROTIGOTINE"
  },
  {
    "form": "TRANSDERMAL PATCH",
    "brand": "NEUPRO 4 MG/24HRS TRANSDERMAL PATCH",
    "route": "TOPICAL",
    "substance": "ROTIGOTINE"
  },
  {
    "form": "TRANSDERMAL PATCH",
    "brand": "NEUPRO 6 MG/24HRS TRANSDERMAL PATCH",
    "route": "TOPICAL",
    "substance": "ROTIGOTINE"
  },
  {
    "form": "TRANSDERMAL PATCH",
    "brand": "NEUPRO 8 MG/24HRS TRANSDERMAL PATCH",
    "route": "TOPICAL",
    "substance": "ROTIGOTINE"
  },
  {
    "form": "COATED TABLET",
    "brand": "NEUROBION 0.2/200/100 MG COATED TABLET",
    "route": "ORAL",
    "substance": "CYANOCOBALAMIN + PYRIDOXINE HCL + THIAMINE DISULFIDE"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "NEUROBION 1/100/100 MG SOLUTION FOR INJECTION",
    "route": "IM",
    "substance": "CYANOCOBALAMIN + PYRIDOXINE HCL + THIAMINE HCL"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "NEUROBION 1/100/100 MG SOLUTION FOR INJECTION",
    "route": "IM",
    "substance": "CYANOCOBALAMIN + PYRIDOXINE HCL + THIAMINE HCL"
  },
  {
    "form": "CAPSULE",
    "brand": "NEURONTIN 300 MG CAPSULE",
    "route": "ORAL",
    "substance": "GABAPENTIN"
  },
  {
    "form": "CAPSULE",
    "brand": "NEURONTIN 400 MG CAPSULE",
    "route": "ORAL",
    "substance": "GABAPENTIN"
  },
  {
    "form": "CAPSULE",
    "brand": "NEUROPLEX 300 MG CAPSULE",
    "route": "ORAL",
    "substance": "GABAPENTIN"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "NEURORUBINE 1/100/100 MG/3ML SOLUTION FOR INJECTION",
    "route": "IM",
    "substance": "CYANOCOBALAMIN + PYRIDOXINE HCL + THIAMINE HCL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "NEURORUBINE FORTE  200/50/1 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "THIAMINE NITRATE + PYRIDOXINE HCL + CYANOCOBALAMIN"
  },
  {
    "form": "SUGAR COATED TABLET",
    "brand": "NEUROVIT 250/100/0.25 MG SUGAR COATED TABLET",
    "route": "ORAL",
    "substance": "THIAMINE HCL + PYRIDOXINE HCL + CYANOCOBALAMIN"
  },
  {
    "form": "CONCENTRATE FOR SOLUTION FOR INFUSION",
    "brand": "NEVOLEEN 1 MG/ML CONCENTRATE FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "NOREPINEPHRINE BITARTRATE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "NEXAVAR 200 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "SORAFENIB"
  },
  {
    "form": "GASTRO RESISTANT GRANULES FOR ORAL SUSPENSION",
    "brand": "NEXIUM 10 MG GASTRO RESISTANT GRANULES FOR ORAL SUSPENSION",
    "route": "ORAL",
    "substance": "ESOMEPRAZOLE"
  },
  {
    "form": "GASTRO RESISTANT TABLET",
    "brand": "NEXIUM 20 MG GASTRO RESISTANT TABLET",
    "route": "ORAL",
    "substance": "ESOMEPRAZOLE"
  },
  {
    "form": "GASTRO RESISTANT TABLET",
    "brand": "NEXIUM 40 MG GASTRO RESISTANT TABLET",
    "route": "ORAL",
    "substance": "ESOMEPRAZOLE"
  },
  {
    "form": "POWDER FOR SOLUTION FOR INJECTION/INFUSION",
    "brand": "NEXIUM 40 MG POWDER FOR SOLUTION FOR INJECTION/INFUSION",
    "route": "IV",
    "substance": "ESOMEPRAZOLE"
  },
  {
    "form": "GRANULES",
    "brand": "NEXPRO GRANULES 10 MG GRANULES",
    "route": "ORAL",
    "substance": "ESOMEPRAZOLE"
  },
  {
    "form": "GASTRO RESISTANT TABLET",
    "brand": "NEXPRO-20 20 MG GASTRO RESISTANT TABLET",
    "route": "ORAL",
    "substance": "ESOMEPRAZOLE"
  },
  {
    "form": "GASTRO RESISTANT TABLET",
    "brand": "NEXPRO-40 40 MG GASTRO RESISTANT TABLET",
    "route": "ORAL",
    "substance": "ESOMEPRAZOLE"
  },
  {
    "form": "SOLUTION FOR INJECTION IN PRE-FILLED PEN",
    "brand": "NGENLA 24 MG/1.2ML SOLUTION FOR INJECTION IN PRE-FILLED PEN",
    "route": "SC",
    "substance": "SOMATROGON"
  },
  {
    "form": "SOLUTION FOR INJECTION IN PRE-FILLED PEN",
    "brand": "NGENLA 60 MG/1.2ML SOLUTION FOR INJECTION IN PRE-FILLED PEN",
    "route": "SC",
    "substance": "SOMATROGON"
  },
  {
    "form": "MEDICATED CHEWING-GUM",
    "brand": "NICORETTE FRESHMINT 2 MG MEDICATED CHEWING-GUM",
    "route": "ORAL",
    "substance": "NICOTINE"
  },
  {
    "form": "MEDICATED CHEWING-GUM",
    "brand": "NICORETTE FRESHMINT 4 MG MEDICATED CHEWING-GUM",
    "route": "ORAL",
    "substance": "NICOTINE"
  },
  {
    "form": "LOZENGES",
    "brand": "NICOTINELL MINT 1 MG LOZENGES",
    "route": "ORAL",
    "substance": "NICOTINE"
  },
  {
    "form": "MEDICATED CHEWING-GUM",
    "brand": "NICOTINELL MINT 2 MG MEDICATED CHEWING-GUM",
    "route": "ORAL",
    "substance": "NICOTINE"
  },
  {
    "form": "TRANSDERMAL PATCH",
    "brand": "NICOTINELL TTS-10 17.5 MG TRANSDERMAL PATCH",
    "route": "TRANSDERMAL",
    "substance": "NICOTINE"
  },
  {
    "form": "TRANSDERMAL PATCH",
    "brand": "NICOTINELL TTS-20 35 MG TRANSDERMAL PATCH",
    "route": "TRANSDERMAL",
    "substance": "NICOTINE"
  },
  {
    "form": "TRANSDERMAL PATCH",
    "brand": "NICOTINELL TTS-30 52.5 MG TRANSDERMAL PATCH",
    "route": "TRANSDERMAL",
    "substance": "NICOTINE"
  },
  {
    "form": "CAPSULE",
    "brand": "NILATRED 150 MG CAPSULE",
    "route": "ORAL",
    "substance": "NILOTINIB HYDROCHLORIDE MONOHYDRATE"
  },
  {
    "form": "CAPSULE",
    "brand": "NILATRED 200 MG CAPSULE",
    "route": "ORAL",
    "substance": "NILOTINIB HYDROCHLORIDE MONOHYDRATE"
  },
  {
    "form": "SOLUTION FOR INJECTION/INFUSION",
    "brand": "NIMBEX 2 MG/ML SOLUTION FOR INJECTION/INFUSION",
    "route": "IV",
    "substance": "CISATRACURIUM"
  },
  {
    "form": "POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "brand": "NIMENRIX   POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "route": "IM",
    "substance": "NEISERRIA MENINGITIDIS GROUP A,C,W-135 AND Y POLYSSACHARIDE EACH 5MCG CONJUGATED WITH 44MCG TETANUS TOXOID CARRIER PROTEIN 44MCG"
  },
  {
    "form": "HARD CAPSULE",
    "brand": "NINLARO 2.3 MG HARD CAPSULE",
    "route": "ORAL",
    "substance": "IXAZOMIB (AS CITRATE)"
  },
  {
    "form": "HARD CAPSULE",
    "brand": "NINLARO 3 MG HARD CAPSULE",
    "route": "ORAL",
    "substance": "IXAZOMIB (AS CITRATE)"
  },
  {
    "form": "HARD CAPSULE",
    "brand": "NINLARO 4 MG HARD CAPSULE",
    "route": "ORAL",
    "substance": "IXAZOMIB (AS CITRATE)"
  },
  {
    "form": "TRANSDERMAL PATCH",
    "brand": "NITRODERM TTS 10 10 MG/24HRS TRANSDERMAL PATCH",
    "route": "TRANSDERMAL",
    "substance": "GLYCERYL TRINITRATE"
  },
  {
    "form": "TRANSDERMAL PATCH",
    "brand": "NITRODERM TTS 5 5 MG/24HRS TRANSDERMAL PATCH",
    "route": "TRANSDERMAL",
    "substance": "GLYCERYL TRINITRATE"
  },
  {
    "form": "CREAM",
    "brand": "NIZORAL 20 MG/G CREAM",
    "route": "TOPICAL",
    "substance": "KETOCONAZOLE"
  },
  {
    "form": "SHAMPOO",
    "brand": "NIZORAL 20 MG/G SHAMPOO",
    "route": "TOPICAL",
    "substance": "KETOCONAZOLE"
  },
  {
    "form": "TABLET",
    "brand": "NIZORTAN  40 MG TABLET",
    "route": "ORAL",
    "substance": "TELMISARTAN"
  },
  {
    "form": "TABLET",
    "brand": "NIZORTAN  80 MG TABLET",
    "route": "ORAL",
    "substance": "TELMISARTAN"
  },
  {
    "form": "TABLET",
    "brand": "NIZORTAN PLUS 40/12.5 MG TABLET",
    "route": "ORAL",
    "substance": "TELMISARTAN + HYDROCHLOROTHIAZIDE"
  },
  {
    "form": "TABLET",
    "brand": "NIZORTAN PLUS 80/12.5 MG TABLET",
    "route": "ORAL",
    "substance": "TELMISARTAN + HYDROCHLOROTHIAZIDE"
  },
  {
    "form": "NASAL SPRAY",
    "brand": "NO RHYNO 0.05 % NASAL SPRAY",
    "route": "NASAL",
    "substance": "MOMETASONE FUROATE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "NOLVADEX 10 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "TAMOXIFEN CITRATE"
  },
  {
    "form": "ORAL SOLUTION",
    "brand": "NOMIT 4 MG/5ML ORAL SOLUTION",
    "route": "ORAL",
    "substance": "ONDANSETRON"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "NOOTROPIL 800 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "PIRACETAM"
  },
  {
    "form": "TABLET",
    "brand": "NOPAIN 250 MG TABLET",
    "route": "ORAL",
    "substance": "NAPROXEN"
  },
  {
    "form": "TABLET",
    "brand": "NOPAIN DS 500 MG TABLET",
    "route": "ORAL",
    "substance": "NAPROXEN"
  },
  {
    "form": "SOLUTION FOR INJECTION IN PRE-FILLED PEN",
    "brand": "NORDITROPIN NORDIFLEX 10 MG/1.5ML SOLUTION FOR INJECTION IN PRE-FILLED PEN",
    "route": "SC",
    "substance": "SOMATROPIN"
  },
  {
    "form": "SOLUTION FOR INJECTION IN PRE-FILLED PEN",
    "brand": "NORDITROPIN NORDIFLEX 15 MG/1.5ML SOLUTION FOR INJECTION IN PRE-FILLED PEN",
    "route": "SC",
    "substance": "SOMATROPIN"
  },
  {
    "form": "SOLUTION FOR INJECTION IN PRE-FILLED PEN",
    "brand": "NORDITROPIN NORDIFLEX 5 MG/1.5ML SOLUTION FOR INJECTION IN PRE-FILLED PEN",
    "route": "SC",
    "substance": "SOMATROPIN"
  },
  {
    "form": "CONCENTRATE FOR SOLUTION FOR INFUSION",
    "brand": "NOREPINEPHRINE KALCEKS 1 MG/ML CONCENTRATE FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "NOREPINEPHRINE TARTRATE"
  },
  {
    "form": "IV INFUSION",
    "brand": "NORMAL SALINE (0.9% W/V SODIUM CHLORIDE) INJECTION 0.9 % W/V IV INFUSION",
    "route": "IV",
    "substance": "SODIUM CHLORIDE"
  },
  {
    "form": "SOLUTION FOR INFUSION",
    "brand": "NORMAL SALINE 0.9 % W/V SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "SODIUM CHLORIDE"
  },
  {
    "form": "TABLET",
    "brand": "NOROXIN 400 MG TABLET",
    "route": "ORAL",
    "substance": "NORFLOXACIN"
  },
  {
    "form": "CONCENTRATE FOR SOLUTION FOR INFUSION",
    "brand": "NORPHED 1 MG/ML CONCENTRATE FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "NORADRENALINE"
  },
  {
    "form": "HARD GELATIN CAPSULE",
    "brand": "NORVASC 5 MG HARD GELATIN CAPSULE",
    "route": "ORAL",
    "substance": "AMLODIPINE BESYLATE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "NORVIR 100 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "RITONAVIR"
  },
  {
    "form": "CONCENTRATE FOR SOLUTION FOR INFUSION",
    "brand": "NOURAX 100 MCG/ML CONCENTRATE FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "DEXMEDETOMIDINE HCL"
  },
  {
    "form": "TABLET",
    "brand": "NO-URIC 100 MG TABLET",
    "route": "ORAL",
    "substance": "ALLOPURINOL"
  },
  {
    "form": "TABLET",
    "brand": "NOVAURIC - 100 100 MG TABLET",
    "route": "ORAL",
    "substance": "ALLOPURINOL"
  },
  {
    "form": "TABLET",
    "brand": "NOVAURIC - 300 300 MG TABLET",
    "route": "ORAL",
    "substance": "ALLOPURINOL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "NOVECIN 200 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "OFLOXACIN"
  },
  {
    "form": "TABLET",
    "brand": "NOVIRAL 200 MG TABLET",
    "route": "ORAL",
    "substance": "ACYCLOVIR"
  },
  {
    "form": "TABLET",
    "brand": "NOVIRAL 400 MG TABLET",
    "route": "ORAL",
    "substance": "ACYCLOVIR"
  },
  {
    "form": "TABLET",
    "brand": "NOVIRAL 800 MG TABLET",
    "route": "ORAL",
    "substance": "ACYCLOVIR"
  },
  {
    "form": "CREAM",
    "brand": "NOVIRAX 5 % CREAM",
    "route": "TOPICAL",
    "substance": "ACYCLOVIR"
  },
  {
    "form": "POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "brand": "NOVOEIGHT 1000 IU POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "route": "IV",
    "substance": "TUROCTOCOG ALFA"
  },
  {
    "form": "POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "brand": "NOVOEIGHT 1500 IU POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "route": "IV",
    "substance": "TUROCTOCOG ALFA"
  },
  {
    "form": "POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "brand": "NOVOEIGHT 250 IU POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "route": "IV",
    "substance": "TUROCTOCOG ALFA"
  },
  {
    "form": "POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "brand": "NOVOEIGHT 500 IU POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "route": "IV",
    "substance": "TUROCTOCOG ALFA"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "NOVOGREL 75 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "CLOPIDOGREL"
  },
  {
    "form": "SUSPENSION FOR INJECTION IN PRE-FILLED PEN",
    "brand": "NOVOMIX 30 FLEXPEN 100 U/ML SUSPENSION FOR INJECTION IN PRE-FILLED PEN",
    "route": "SC",
    "substance": "BIPHASIC INSULIN ASPART"
  },
  {
    "form": "TABLET",
    "brand": "NOVONORM 0.5 MG TABLET",
    "route": "ORAL",
    "substance": "REPAGLINIDE"
  },
  {
    "form": "TABLET",
    "brand": "NOVONORM 1 MG TABLET",
    "route": "ORAL",
    "substance": "REPAGLINIDE"
  },
  {
    "form": "TABLET",
    "brand": "NOVONORM 2 MG TABLET",
    "route": "ORAL",
    "substance": "REPAGLINIDE"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "NOVORAPID 100 IU/ML SOLUTION FOR INJECTION",
    "route": "IV/SC",
    "substance": "INSULIN ASPART"
  },
  {
    "form": "SOLUTION FOR INJECTION IN PRE-FILLED PEN",
    "brand": "NOVORAPID FLEXPEN 100 IU/ML SOLUTION FOR INJECTION IN PRE-FILLED PEN",
    "route": "SC",
    "substance": "INSULIN ASPART"
  },
  {
    "form": "POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "brand": "NOVOSEVEN 1 MG POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "route": "IV",
    "substance": "EPTACOG ALFA (ACTIVATED)"
  },
  {
    "form": "POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "brand": "NOVOTHIRTEEN 2500 IU/3ML POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "route": "IV",
    "substance": "CATRIDECACOG"
  },
  {
    "form": "GASTRO RESISTANT TABLET",
    "brand": "NOXAFIL 100 MG GASTRO RESISTANT TABLET",
    "route": "ORAL",
    "substance": "POSACONAZOLE"
  },
  {
    "form": "ORAL SUSPENSION",
    "brand": "NOXAFIL 40 MG/ML ORAL SUSPENSION",
    "route": "ORAL",
    "substance": "POSACONAZOLE"
  },
  {
    "form": "CAPSULE",
    "brand": "NTARIBZ 100 100 MG CAPSULE",
    "route": "ORAL",
    "substance": "NINTEDANIB"
  },
  {
    "form": "CAPSULE",
    "brand": "NTARIBZ 150 150 MG CAPSULE",
    "route": "ORAL",
    "substance": "NINTEDANIB"
  },
  {
    "form": "POWDER FOR SOLUTION FOR INJECTION",
    "brand": "NUCALA 100 MG POWDER FOR SOLUTION FOR INJECTION",
    "route": "SC",
    "substance": "MEPOLIZUMAB"
  },
  {
    "form": "SOLUTION FOR INJECTION IN PRE-FILLED PEN",
    "brand": "NUCALA 100 MG SOLUTION FOR INJECTION IN PRE-FILLED PEN",
    "route": "SC",
    "substance": "MEPOLIZUMAB"
  },
  {
    "form": "SOLUTION FOR INJECTION IN PRE-FILLED SYRINGE",
    "brand": "NUCALA 100 MG SOLUTION FOR INJECTION IN PRE-FILLED SYRINGE",
    "route": "SC",
    "substance": "MEPOLIZUMAB"
  },
  {
    "form": "SOLUTION FOR INJECTION IN PRE-FILLED SYRINGE",
    "brand": "NUCALA 40 MG/0.4ML SOLUTION FOR INJECTION IN PRE-FILLED SYRINGE",
    "route": "SC",
    "substance": "MEPOLIZUMAB"
  },
  {
    "form": "TABLET",
    "brand": "NUCLEOBUVIR 400 MG TABLET",
    "route": "ORAL",
    "substance": "SOFOSBUVIR"
  },
  {
    "form": "EMULSION FOR INFUSION",
    "brand": "NUMETA G13%E 13 % EMULSION FOR INFUSION",
    "route": "IV",
    "substance": "AMINO ACID CHAMBER: ALANINE 0.75G + ARGININE 0.78G + ASPARTIC ACID 0.56G + CYSTEINE 0.18G + GLUTAMIC ACID 0.93G + GLYCINE 0.37G + HISTIDINE 0.35G + ISOLEUCINE 0.62G + LEUCINE 0.93G + LYSINE MONOHYDRATE (EQUIVALENT TO LYSINE) 1.15G (1.03 G) + METHIONINE 0.22G + ORNITHINE HYDROCHLORIDE (EQUIVALENT TO ORNITHINE) 0.30G (0.23G) + PHENYLALANINE 0.39G + PROLINE 0.28G + SERINE 0.37G + TAURINE 0.06G + THREONINE 0.35G + TRYPTOPHAN 0.19G + TYROSINE 0.07G + VALINE 0.71G + POTASSIUM ACETATE 0.61G + CALCIUM CHLORIDE DIHYDRATE 0.55G + MAGNESIUM ACETATE TETRAHYDRATE 0.10G + SODIUM GLYCEROPHOSPHATE HYDRATED 0.98G.\nGLUCOSE CHAMBER: GLUCOSE MONOHYDRATE (EQUIVALENT TO GLUCOSE ANHYDROUS) 44.00G (40.00G).\nLIPID CHAMBER: REFINED OLIVE OIL (APPROXIMATELY 80%) + REFINED SOYA BEAN OIL (APPROXIMATELY 20%) 7.5G."
  },
  {
    "form": "EMULSION FOR INFUSION",
    "brand": "NUMETA G16%E 16 % EMULSION FOR INFUSION",
    "route": "IV",
    "substance": "AMINO ACID CHAMBER: ALANINE 0.75G + ARGININE 0.78G + ASPARTIC ACID 0.56G + CYSTEINE 0.18G + GLUTAMIC ACID 0.93G + GLYCINE 0.37G + HISTIDINE 0.35G + ISOLEUCINE 0.62G + LEUCINE 0.93G + LYSINE MONOHYDRATE (EQUIVALENT TO LYSINE) 1.15G (1.03 G) + METHIONINE 0.22G + ORNITHINE HYDROCHLORIDE (EQUIVALENT TO ORNITHINE) 0.30G (0.23G) + PHENYLALANINE 0.39G + PROLINE 0.28G + SERINE 0.37G + TAURINE 0.06G + THREONINE 0.35G + TRYPTOPHAN 0.19G + TYROSINE 0.07G + VALINE 0.71G + POTASSIUM ACETATE 0.61G + CALCIUM CHLORIDE DIHYDRATE 0.55G + MAGNESIUM ACETATE TETRAHYDRATE 0.10G + SODIUM GLYCEROPHOSPHATE HYDRATED 0.98G.\nGLUCOSE CHAMBER: GLUCOSE MONOHYDRATE (EQUIVALENT TO GLUCOSE ANHYDROUS) 44.00G, (40.00G).\nLIPID CHAMBER: REFINED OLIVE OIL (APPROXIMATELY 80%) + REFINED SOYA BEAN OIL (APPROXIMATELY 20%) 7.5G."
  },
  {
    "form": "EMULSION FOR INFUSION",
    "brand": "NUMETA G19%E 19 % EMULSION FOR INFUSION",
    "route": "IV",
    "substance": "AMINO ACID CHAMBER: ALANINE 0.75G + ARGININE 0.78G + ASPARTIC ACID 0.56G + CYSTEINE 0.18G + GLUTAMIC ACID 0.93G + GLYCINE 0.37G + HISTIDINE 0.35G + ISOLEUCINE 0.62G + LEUCINE 0.93G + LYSINE MONOHYDRATE (EQUIVALENT TO LYSINE) 1.15G (1.03 G) + METHIONINE 0.22G + ORNITHINE HYDROCHLORIDE (EQUIVALENT TO ORNITHINE) 0.30G (0.23G) + PHENYLALANINE 0.39G + PROLINE 0.28G + SERINE 0.37G + TAURINE 0.06G + THREONINE 0.35G + TRYPTOPHAN 0.19G + TYROSINE 0.07G + VALINE 0.71G + POTASSIUM ACETATE 0.61G + CALCIUM CHLORIDE DIHYDRATE 0.55G + MAGNESIUM ACETATE TETRAHYDRATE 0.10G + SODIUM GLYCEROPHOSPHATE HYDRATED 0.98G.\nGLUCOSE CHAMBER: GLUCOSE MONOHYDRATE (EQUIVALENT TO GLUCOSE ANHYDROUS) 44.00G, (40.00G).\nLIPID CHAMBER: REFINED OLIVE OIL (APPROXIMATELY 80%) + REFINED SOYA BEAN OIL (APPROXIMATELY 20%) 7.5G."
  },
  {
    "form": "COATED TABLET",
    "brand": "NUROFEN COLD AND FLU 200/30 MG COATED TABLET",
    "route": "ORAL",
    "substance": "IBUPROFEN + PSEUDOEPHEDRINE HCL"
  },
  {
    "form": "ORAL SUSPENSION",
    "brand": "NUROFEN FOR CHILDREN 100 MG/5ML ORAL SUSPENSION",
    "route": "ORAL",
    "substance": "IBUPROFEN"
  },
  {
    "form": "ORALLY DISINTEGRATING TABLETS",
    "brand": "NURTEC 75 MG ORALLY DISINTEGRATING TABLETS",
    "route": "ORAL",
    "substance": "RIMEGEPANT SULFATE"
  },
  {
    "form": "ENTERIC COATED TABLET",
    "brand": "NU-SEALS 75 75 MG ENTERIC COATED TABLET",
    "route": "ORAL",
    "substance": "ACETYLSALICYLIC ACID"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "NU-SPASM 20 MG/ML SOLUTION FOR INJECTION",
    "route": "IV/IM",
    "substance": "HYOSCINE-N-BUTYL BROMIDE"
  },
  {
    "form": "VAGINAL GEL",
    "brand": "NUVESSA 65 MG VAGINAL GEL",
    "route": "VAGINAL",
    "substance": "METRONIDAZOLE"
  },
  {
    "form": "CREAM",
    "brand": "NYSTALOCAL   CREAM",
    "route": "TOPICAL",
    "substance": "CHLORHEXIDINE DIHYDROCHLORIDE 11.50 MG/G + DEXAMETHASONE 1MG/G + NYSTATIN 100000IU/G"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "NYVEPRIA 6 MG/0.6ML SOLUTION FOR INJECTION",
    "route": "SC",
    "substance": "PEGFILGRASTIM"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "OCALIVA 10 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "OBETICHOLIC ACID"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "OCALIVA 5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "OBETICHOLIC ACID"
  },
  {
    "form": "CONCENTRATE FOR SOLUTION FOR INFUSION",
    "brand": "OCREVUS 300 MG/10ML CONCENTRATE FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "OCRELIZUMAB"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "OCREVUS 920 MG/23ML SOLUTION FOR INJECTION",
    "route": "SC",
    "substance": "OCRELIZUMAB"
  },
  {
    "form": "SOLUTION FOR INFUSION",
    "brand": "OCTAGAM 5 % SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "IMUNOGLOBULIN"
  },
  {
    "form": "POWDER AND SOLVENT FOR SOLUTION FOR INFUSION",
    "brand": "OCTAPLEX 500 IU POWDER AND SOLVENT FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "FACTOR II, FACTOR VII, FACTOR IX, FACTOR X, PROTEIN C, PROTEIN S"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "OCTOCAINE 100 0.01/20 MG/ML SOLUTION FOR INJECTION",
    "route": "INFILTRATION",
    "substance": "EPINEPHRINE + LIDOCAINE HCL"
  },
  {
    "form": "EYE DROPS",
    "brand": "OCUGESIC 0.1 % EYE DROPS",
    "route": "OPHTHALMIC",
    "substance": "DICLOFENAC SODIUM"
  },
  {
    "form": "EYE DROPS",
    "brand": "OCULAC 0.3/0.5 % W/V EYE DROPS",
    "route": "OPHTHALMIC",
    "substance": "SODIUM CHLORIDE + HYPROMELLOSE"
  },
  {
    "form": "EYE DROPS",
    "brand": "OCURED 0.5/0.025 % EYE DROPS",
    "route": "OPHTHALMIC",
    "substance": "ANTAZOLINE SULFATE + NAPHAZOLINE NITRATE"
  },
  {
    "form": "SOFT CAPSULES",
    "brand": "OFEV 100 MG SOFT CAPSULES",
    "route": "ORAL",
    "substance": "NINTEDANIB"
  },
  {
    "form": "SOFT CAPSULES",
    "brand": "OFEV 150 MG SOFT CAPSULES",
    "route": "ORAL",
    "substance": "NINTEDANIB"
  },
  {
    "form": "TABLET",
    "brand": "OFLOXACIN 200 MG TABLET",
    "route": "ORAL",
    "substance": "OFLOXACIN"
  },
  {
    "form": "TABLETS",
    "brand": "OLAXY 60 MG TABLETS",
    "route": "ORAL",
    "substance": "LOXOPROFEN SODIUM"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "OLAZINE 10 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "OLANZAPINE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "OLAZINE 15 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "OLANZAPINE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "OLAZINE 2.5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "OLANZAPINE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "OLAZINE 20 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "OLANZAPINE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "OLAZINE 5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "OLANZAPINE"
  },
  {
    "form": "ORODISPERSIBLE TABLET",
    "brand": "OLEXA 10 MG ORODISPERSIBLE TABLET",
    "route": "ORAL",
    "substance": "OLANZAPINE"
  },
  {
    "form": "ORODISPERSIBLE TABLET",
    "brand": "OLEXA 5 MG ORODISPERSIBLE TABLET",
    "route": "ORAL",
    "substance": "OLANZAPINE"
  },
  {
    "form": "GEL",
    "brand": "OLFEN 1 % GEL",
    "route": "TOPICAL",
    "substance": "DICLOFENAC SODIUM"
  },
  {
    "form": "CUTANEOUS PATCH",
    "brand": "OLFEN 140 MG CUTANEOUS PATCH",
    "route": "TOPICAL",
    "substance": "DICLOFENAC SODIUM"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "OLFEN 75 MG/2ML SOLUTION FOR INJECTION",
    "route": "IM",
    "substance": "DICLOFENAC SODIUM + LIDOCAINE HCL"
  },
  {
    "form": "PROLONGED RELEASE CAPSULE",
    "brand": "OLFEN-100 SR 100 MG PROLONGED RELEASE CAPSULE",
    "route": "ORAL",
    "substance": "DICLOFENAC SODIUM"
  },
  {
    "form": "GASTRO RESISTANT TABLET",
    "brand": "OLFEN-50 50 MG GASTRO RESISTANT TABLET",
    "route": "ORAL",
    "substance": "DICLOFENAC SODIUM"
  },
  {
    "form": "PROLONGED RELEASE TABLET",
    "brand": "OLFEN-75 SR 75 MG PROLONGED RELEASE TABLET",
    "route": "ORAL",
    "substance": "DICLOFENAC SODIUM"
  },
  {
    "form": "CAPSULE",
    "brand": "OLICAN 0.5 MG CAPSULE",
    "route": "ORAL",
    "substance": "FINGOLIMOD HCL"
  },
  {
    "form": "EMULSION FOR INFUSION",
    "brand": "OLIMEL N7 E EMULSION FOR INFUSION 7 G/L EMULSION FOR INFUSION",
    "route": "IV",
    "substance": "ALANINE 12.82 G+ARGININE 8.68 G+ASPARTIC ACID 2.56 G+GLUTAMIC ACID 4.42 G+GLYCINE 6.14G+HISTIDINE 5.29 G+ISOLEUCINE 4.42G+LEUCINE 6.14G+LYSINE ACETATE EQUIVALENT TO LYSINE 6.97G+METHIONINE 4.42G+PHENYLALANINE 6.14 G+PROLINE 5.29 G+SERINE 3.20 G+THREONINE 4.42G+TRYPTOPHAN 1.47 G+TYROSINE 0.22 G+VALINE 5.66 G+SODIUM ACETATE TRIHYDRATE 2.99G+POTASSIUM CHLORIDE 7.34 G+MAGNESIUM CHLORIDE HEXAHYDRATE 4.47 G+SODIUM GLYCEROPHOSPHATE, HYDRATED 9.00 G+GLUCOSE, MONOHYDRATE 308 G CALCIUM CHLORIDE DIHYDRATE 1.03 G + (OLIVE OIL, REFINED AND SOYA-BEAN OIL, REFINED= 80.00G)"
  },
  {
    "form": "EMULSION FOR INFUSION",
    "brand": "OLIMEL N7 E EMULSION FOR INFUSION 7 G/L EMULSION FOR INFUSION",
    "route": "IV",
    "substance": "ALANINE 9.16 G+ARGININE 6.20 G+ASPARTIC ACID 1.83 G+GLUTAMIC ACID 3.16 G+GLYCINE 4.39G+HISTIDINE 3.77 G+ISOLEUCINE 3.16 G+LEUCINE 4.39 G+LYSINE ACETATE EQUIVALENT TO LYSINE4.98 G+METHIONINE 3.16 G+PHENYLALANINE 4.39 G+PROLINE 3.77 G+SERINE 2.50 G+THREONINE 3.16 G+TRYPTOPHAN 1.06 G+TYROSINE 0.16 G+VALINE 4.05 G+SODIUM +ACETATE TRIHYDRATE 2.89 G+POTASSIUM CHLORIDE 2.98 G+MAGNESIUM CHLORIDE HEXAHYDRATE 1.12 G+SODIUM GLYCEROPHOSPHATE, HYDRATED 4.78 G+GLUCOSE, MONOHYDRATE206.25 G EQUIVALENT TO GLUCOSE ANHYDROUS 187.5 G+CALCIUM CHLORIDE DIHYDRATE 0.74 G +(OLIVE OIL, REFINED AND SOYA-BEAN OIL, REFINED= 40.00G)"
  },
  {
    "form": "EMULSION FOR INFUSION",
    "brand": "OLIMEL N9 E EMULSION FOR INFUSION 9 G/L EMULSION FOR INFUSION",
    "route": "IV",
    "substance": "ALANINE 8.24G+ARGININE 5.58G+ASPARTIC ACID 1.65G+GLUTAMIC ACID 2.84G+GLYCINE 3.95G+HISTIDINE 3.40G+ISOLEUCINE 2.84G+LEUCINE 3.95G+LYSINE ACETATE EQUIVALENT TO LYSINE 6.32G+METHIONINE 2.84G+PHENYLALANINE 3.95G+PROLINE 3.40G+SERINE 2.25G+THREONINE 2.84G+TRYPTOPHAN 0.95G+TYROSINE 0.15G+VALINE 3.64G+SODIUM ACETATE TRIHYDRATE 1.50G+POTASSIUM CHLORIDE 2.24G+MAGNESIUM CHLORIDE HEXAHYDRATE 0.81 G+SODIUM GLYCEROPHOSPHATE, HYDRATED 4.5G+GLUCOSE, MONOHYDRATE 121.00G CALCIUM CHLORIDE DIHYDRATE 0.52 G + (OLIVE OIL, REFINED AND SOYA-BEAN OIL, REFINED= 40.00G)"
  },
  {
    "form": "EMULSION FOR INFUSION",
    "brand": "OLIMEL N9 E EMULSION FOR INFUSION 9 G/L EMULSION FOR INFUSION",
    "route": "IV",
    "substance": "ALANINE 16.48G+ARGININE 11.16G+ASPARTIC ACID 3.30G+GLUTAMIC ACID 5.96G+GLYCINE 7.90G+HISTIDINE 6.79G+ISOLEUCINE 5.69G+LEUCINE 7.90G+LYSINE ACETATE EQUIVALENT TO LYSINE 12.67G+METHIONINE 5.69G+PHENYLALANINE 7.90G+PROLINE 6.79G+SERINE 4.50G+THREONINE 5.69G+TRYPTOPHAN 1.90G+TYROSINE 0.30G+VALINE 7.29G+SODIUM ACETATE TRIHYDRATE 2.99G+POTASSIUM CHLORIDE 4.47G+MAGNESIUM CHLORIDE HEXAHYDRATE 1.62G+SODIUM GLYCEROPHOSPHATE, HYDRATED 7.34 G+GLUCOSE, MONOHYDRATE 242G CALCIUM CHLORIDE DIHYDRATE 1.03 G + (OLIVE OIL, REFINED AND SOYA-BEAN OIL, REFINED= 80.00G)"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "OLMAC 20 20 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "OLMESARTAN MEDOXOMIL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "OLMAC 40 40 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "OLMESARTAN MEDOXOMIL"
  },
  {
    "form": "FILM-COATED TABLET",
    "brand": "OLMAC A 20/5 MG FILM-COATED TABLET",
    "route": "ORAL",
    "substance": "OLMESARTAN MEDOXOMIL + AMLODEPINE BESYLATE"
  },
  {
    "form": "FILM-COATED TABLET",
    "brand": "OLMAC A 40/5 MG FILM-COATED TABLET",
    "route": "ORAL",
    "substance": "OLMESARTAN MEDOXOMIL + AMLODEPINE BESYLATE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "OLMAT AM  20/10 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "OLMESARTAN MEDOXOMIL + AMLODEPINE BESYLATE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "OLMAT AM  20/5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "OLMESARTAN MEDOXOMIL + AMLODEPINE BESYLATE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "OLMAT AM  40/10 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "OLMESARTAN MEDOXOMIL + AMLODEPINE BESYLATE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "OLMAT AM  40/5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "OLMESARTAN MEDOXOMIL + AMLODEPINE BESYLATE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "OLMAT-20 20 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "OLMESARTAN MEDOXOMIL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "OLMAT-40 40 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "OLMESARTAN MEDOXOMIL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "OLMECARD-A  20/10 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "OLMESARTAN MEDOXOMIL + AMLODIPINE BESYLATE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "OLMECARD-A  20/5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "OLMESARTAN MEDOXOMIL + AMLODIPINE BESYLATE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "OLMECARD-A  40/10 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "OLMESARTAN MEDOXOMIL + AMLODIPINE BESYLATE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "OLMECARD-A  40/5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "OLMESARTAN MEDOXOMIL + AMLODIPINE BESYLATE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "OLMEDINE 20/5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "OLMESARTAN MEDOXOMIL + AMLODIPINE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "OLMEDINE 40/10 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "OLMESARTAN MEDOXOMIL + AMLODIPINE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "OLMEDINE 40/5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "OLMESARTAN MEDOXOMIL + AMLODIPINE"
  },
  {
    "form": "FILM-COATED TABLET",
    "brand": "OLMEDINE HCT 20/5/12.5 MG FILM-COATED TABLET",
    "route": "ORAL",
    "substance": "OLMESARTAN MEDOXOMIL + AMLODIPINE BESYLATE + HYDROCHLOROTHIAZIDE"
  },
  {
    "form": "FILM-COATED TABLET",
    "brand": "OLMEDINE HCT 40/10/12.5 MG FILM-COATED TABLET",
    "route": "ORAL",
    "substance": "OLMESARTAN MEDOXOMIL + AMLODIPINE BESYLATE + HYDROCHLOROTHIAZIDE"
  },
  {
    "form": "FILM-COATED TABLET",
    "brand": "OLMEDINE HCT 40/10/25 MG FILM-COATED TABLET",
    "route": "ORAL",
    "substance": "OLMESARTAN MEDOXOMIL + AMLODIPINE BESYLATE + HYDROCHLOROTHIAZIDE"
  },
  {
    "form": "FILM-COATED TABLET",
    "brand": "OLMEDINE HCT 40/5/12.5 MG FILM-COATED TABLET",
    "route": "ORAL",
    "substance": "OLMESARTAN MEDOXOMIL + AMLODIPINE BESYLATE + HYDROCHLOROTHIAZIDE"
  },
  {
    "form": "FILM-COATED TABLET",
    "brand": "OLMEDINE HCT 40/5/25 MG FILM-COATED TABLET",
    "route": "ORAL",
    "substance": "OLMESARTAN MEDOXOMIL + AMLODIPINE BESYLATE + HYDROCHLOROTHIAZIDE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "OLMEPRESS 20 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "OLMESARTAN MEDOXOMIL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "OLMEPRESS 40 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "OLMESARTAN MEDOXOMIL"
  },
  {
    "form": "FILM-COATED TABLET",
    "brand": "OLMESPEC 20 20 MG FILM-COATED TABLET",
    "route": "ORAL",
    "substance": "OLMESARTAN MEDOXOMIL"
  },
  {
    "form": "FILM-COATED TABLET",
    "brand": "OLMESPEC 40 40 MG FILM-COATED TABLET",
    "route": "ORAL",
    "substance": "OLMESARTAN MEDOXOMIL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "OLMETEC 20 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "OLMESARTAN MEDOXOMIL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "OLMETEC 40 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "OLMESARTAN MEDOXOMIL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "OLMETEC PLUS 20/12.5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "OLMESARTAN MEDOXOMIL + HYDROCHLOROTHIAZIDE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "OLMETEC PLUS 40/12.5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "OLMESARTAN MEDOXOMIL + HYDROCHLOROTHIAZIDE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "OLMETEC PLUS 40/25 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "OLMESARTAN MEDOXOMIL + HYDROCHLOROTHIAZIDE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "OLMIRA 20/5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "OLMESARTAN MEDOXOMIL + AMLODEPINE BESYLATE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "OLMIRA 40/10 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "OLMESARTAN MEDOXOMIL + AMLODEPINE BESYLATE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "OLMIRA 40/5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "OLMESARTAN MEDOXOMIL + AMLODEPINE BESYLATE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "OLNEDA 20/10 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "OLMESARTAN MEDOXOMIL + AMLODEPINE BESYLATE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "OLNEDA 20/5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "OLMESARTAN MEDOXOMIL + AMLODEPINE BESYLATE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "OLNEDA 40/10 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "OLMESARTAN MEDOXOMIL + AMLODEPINE BESYLATE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "OLNEDA 40/5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "OLMESARTAN MEDOXOMIL + AMLODEPINE BESYLATE"
  },
  {
    "form": "OPHTHALMIC SOLUTION",
    "brand": "OLOPAT 0.1 % OPHTHALMIC SOLUTION",
    "route": "OPHTHALMIC",
    "substance": "OLOPATADINE HCL"
  },
  {
    "form": "EYE DROPS",
    "brand": "OLOPAT U.D 0.1 % EYE DROPS",
    "route": "OPHTHALMIC",
    "substance": "OLOPATADINE HCL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "OLSAR 10 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "OLMESARTAN MEDOXOMIL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "OLSAR 20 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "OLMESARTAN MEDOXOMIL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "OLSAR 40 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "OLMESARTAN MEDOXOMIL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "OLUMIANT 2 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "BARICITINIB"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "OLUMIANT 4 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "BARICITINIB"
  },
  {
    "form": "TABLET",
    "brand": "OMACE 10 MG TABLET",
    "route": "ORAL",
    "substance": "LISINOPRIL"
  },
  {
    "form": "TABLET",
    "brand": "OMACE 20 MG TABLET",
    "route": "ORAL",
    "substance": "LISINOPRIL"
  },
  {
    "form": "TABLET",
    "brand": "OMACE 5 MG TABLET",
    "route": "ORAL",
    "substance": "LISINOPRIL"
  },
  {
    "form": "ORAL SUSPENSION",
    "brand": "OMACEPH 125 MG/5ML ORAL SUSPENSION",
    "route": "ORAL",
    "substance": "CEFALEXIN MONOHYDRATE"
  },
  {
    "form": "CAPSULE",
    "brand": "OMACEPH 250 MG CAPSULE",
    "route": "ORAL",
    "substance": "CEFALEXIN MONOHYDRATE"
  },
  {
    "form": "TABLET",
    "brand": "OMACID 200/200 MG TABLET",
    "route": "ORAL",
    "substance": "ALUMINIUM HYDROXIDE + MAGNESIUM HYDROXIDE"
  },
  {
    "form": "ORAL SUSPENSION",
    "brand": "OMACID 215/80 MG/5ML ORAL SUSPENSION",
    "route": "ORAL",
    "substance": "ALUMINIUM HYDROXIDE + MAGNESIUM HYDROXIDE"
  },
  {
    "form": "ORAL DROPS",
    "brand": "OMACILLIN 100 MG/ML ORAL DROPS",
    "route": "ORAL",
    "substance": "AMOXICILLIN"
  },
  {
    "form": "POWDER FOR ORAL SUSPENSION",
    "brand": "OMACILLIN 125 MG/5ML POWDER FOR ORAL SUSPENSION",
    "route": "ORAL",
    "substance": "AMOXICILLIN"
  },
  {
    "form": "CAPSULE",
    "brand": "OMACILLIN 250 MG CAPSULE",
    "route": "ORAL",
    "substance": "AMOXICILLIN"
  },
  {
    "form": "POWDER FOR ORAL SUSPENSION",
    "brand": "OMACILLIN 250 MG/5ML POWDER FOR ORAL SUSPENSION",
    "route": "ORAL",
    "substance": "AMOXICILLIN"
  },
  {
    "form": "CAPSULE",
    "brand": "OMACILLIN 500 MG CAPSULE",
    "route": "ORAL",
    "substance": "AMOXICILLIN"
  },
  {
    "form": "TABLET",
    "brand": "OMACIP 250 MG TABLET",
    "route": "ORAL",
    "substance": "CIPROFLOXACIN"
  },
  {
    "form": "TABLET",
    "brand": "OMACIP 500 MG TABLET",
    "route": "ORAL",
    "substance": "CIPROFLOXACIN"
  },
  {
    "form": "CAPSULE",
    "brand": "OMACOR 1000 MG CAPSULE",
    "route": "ORAL",
    "substance": "OMEGA-3-ACID ETHYL ESTERS"
  },
  {
    "form": "TABLET",
    "brand": "OMAFEN 400 MG TABLET",
    "route": "ORAL",
    "substance": "IBUPROFEN"
  },
  {
    "form": "CAPSULE",
    "brand": "OMAPRO 20 20 MG CAPSULE",
    "route": "ORAL",
    "substance": "OMEPRAZOLE"
  },
  {
    "form": "ORAL DROPS",
    "brand": "OMATHROCIN 100 MG/2.5ML ORAL DROPS",
    "route": "ORAL",
    "substance": "ERYTHROMYCIN ETHYLSUCCINATE"
  },
  {
    "form": "POWDER FOR ORAL SUSPENSION",
    "brand": "OMATHROCIN 200 200 MG/5ML POWDER FOR ORAL SUSPENSION",
    "route": "ORAL",
    "substance": "ERYTHROMYCIN ETHYLSUCCINATE"
  },
  {
    "form": "TABLET",
    "brand": "OMATHROCIN 250 MG TABLET",
    "route": "ORAL",
    "substance": "ERYTHROMYCIN"
  },
  {
    "form": "TABLET",
    "brand": "OMCET 10 MG TABLET",
    "route": "ORAL",
    "substance": "CETIRIZINE HCL"
  },
  {
    "form": "ORAL DROPS",
    "brand": "OMCET 10 MG/ML ORAL DROPS",
    "route": "ORAL",
    "substance": "CETIRIZINE HCL"
  },
  {
    "form": "SYRUP",
    "brand": "OMCET 5 MG/5ML SYRUP",
    "route": "ORAL",
    "substance": "CETIRIZINE HCL"
  },
  {
    "form": "CAPSULE",
    "brand": "OMDEGZI 10 MG CAPSULE",
    "route": "ORAL",
    "substance": "LENALIDOMIDE"
  },
  {
    "form": "CAPSULE",
    "brand": "OMDEGZI 15 MG CAPSULE",
    "route": "ORAL",
    "substance": "LENALIDOMIDE"
  },
  {
    "form": "CAPSULE",
    "brand": "OMDEGZI 25 MG CAPSULE",
    "route": "ORAL",
    "substance": "LENALIDOMIDE"
  },
  {
    "form": "CAPSULE",
    "brand": "OMDEGZI 5 MG CAPSULE",
    "route": "ORAL",
    "substance": "LENALIDOMIDE"
  },
  {
    "form": "ENTERIC COATED TABLET",
    "brand": "OMEDAR 20 MG ENTERIC COATED TABLET",
    "route": "ORAL",
    "substance": "OMEPRAZOLE"
  },
  {
    "form": "CAPSULE",
    "brand": "OMEPRAZOLE 20 MG CAPSULE",
    "route": "ORAL",
    "substance": "OMEPRAZOLE"
  },
  {
    "form": "CAPSULE",
    "brand": "OMEPREX 20 MG CAPSULE",
    "route": "ORAL",
    "substance": "OMEPRAZOLE"
  },
  {
    "form": "CAPSULE",
    "brand": "OMEPREX PLUS 40/1100 MG CAPSULE",
    "route": "ORAL",
    "substance": "OMEPRAZOLE + SODIUM BICARBONATE"
  },
  {
    "form": "CAPSULE",
    "brand": "OMEZYN 20 MG CAPSULE",
    "route": "ORAL",
    "substance": "OMEPRAZOLE"
  },
  {
    "form": "CAPSULE",
    "brand": "OMEZYN PLUS 40/1100 MG CAPSULE",
    "route": "ORAL",
    "substance": "OMEPRAZOLE + SODIUM BICARBONATE"
  },
  {
    "form": "CAPSULE",
    "brand": "OMEZYN-40 40 MG CAPSULE",
    "route": "ORAL",
    "substance": "OMEPRAZOLE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "OMFORMIN 1000 1000 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "METFORMIN HYDROCHLORIDE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "OMFORMIN 500 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "METFORMIN HCL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "OMFORMIN 850 850 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "METFORMIN HYDROCHLORIDE"
  },
  {
    "form": "POWDER FOR SOLUTION FOR INFUSION",
    "brand": "OMISEC 40 MG POWDER FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "OMEPRAZOLE"
  },
  {
    "form": "CAPSULE",
    "brand": "OMIZ 20 MG CAPSULE",
    "route": "ORAL",
    "substance": "OMEPRAZOLE"
  },
  {
    "form": "POWDER FOR SOLUTION FOR INFUSION",
    "brand": "OMIZ 40 MG POWDER FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "OMEPRAZOLE"
  },
  {
    "form": "CAPSULE",
    "brand": "OMIZ PLUS 40/1100 MG CAPSULE",
    "route": "ORAL",
    "substance": "OMEPRAZOLE + SODIUM BICARBONATE"
  },
  {
    "form": "CAPSULE",
    "brand": "OMIZAC 20 MG CAPSULE",
    "route": "ORAL",
    "substance": "OMEPRAZOLE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "OMJJARA 100 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "MOMELOTINIB"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "OMJJARA 150 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "MOMELOTINIB"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "OMJJARA 200 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "MOMELOTINIB"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "OMNIC OCAS 0.4 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "TAMSULOSIN HCL"
  },
  {
    "form": "ORAL SUSPENSION",
    "brand": "OMNICEF 125 MG/5ML ORAL SUSPENSION",
    "route": "ORAL",
    "substance": "CEFDINIR"
  },
  {
    "form": "ORAL SUSPENSION",
    "brand": "OMNICEF 250 MG/5ML ORAL SUSPENSION",
    "route": "ORAL",
    "substance": "CEFDINIR"
  },
  {
    "form": "CAPSULE",
    "brand": "OMNICEF 300 MG CAPSULE",
    "route": "ORAL",
    "substance": "CEFDINIR"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "OMNICEF 600 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "CEFDINIR"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "OMNIPAQUE 300 MGI/ML  SOLUTION FOR INJECTION",
    "route": "VARIOUS",
    "substance": "IOHEXOL"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "OMNIPAQUE 350 MGI/ML  SOLUTION FOR INJECTION",
    "route": "VARIOUS",
    "substance": "IOHEXOL"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "OMNISCAN 287 MG/ML  SOLUTION FOR INJECTION",
    "route": "IV",
    "substance": "GADODIAMIDE"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "OMNITROPE 10 MG/1.5ML SOLUTION FOR INJECTION",
    "route": "SC",
    "substance": "SOMATROPIN"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "OMNITROPE 5 MG/1.5ML SOLUTION FOR INJECTION",
    "route": "SC",
    "substance": "SOMATROPIN"
  },
  {
    "form": "ORAL DROPS",
    "brand": "OMOL 100 MG/ML ORAL DROPS",
    "route": "ORAL",
    "substance": "PARACETAMOL"
  },
  {
    "form": "SYRUP",
    "brand": "OMOL 120 MG/5ML SYRUP",
    "route": "ORAL",
    "substance": "PARACETAMOL"
  },
  {
    "form": "SYRUP",
    "brand": "OMOL 250 MG/5ML SYRUP",
    "route": "ORAL",
    "substance": "PARACETAMOL"
  },
  {
    "form": "TABLET",
    "brand": "OMOL 500 MG TABLET",
    "route": "ORAL",
    "substance": "PARACETAMOL"
  },
  {
    "form": "TABLET",
    "brand": "OMOL COLD & FLU 500/30/2 MG TABLET",
    "route": "ORAL",
    "substance": "PARACETAMOL + PSEUDOEPHEDRINE HCL + CHLORPHENIRAMINE MALEATE"
  },
  {
    "form": "TABLET",
    "brand": "OMOL EXTRA 500/65 MG TABLET",
    "route": "ORAL",
    "substance": "PARACETAMOL + CAFFEINE"
  },
  {
    "form": "SYRUP",
    "brand": "OMVIL 2 MG/5ML SYRUP",
    "route": "ORAL",
    "substance": "CHLORPHENIRAMINE MALEATE"
  },
  {
    "form": "TABLET",
    "brand": "OMVIL 4 MG TABLET",
    "route": "ORAL",
    "substance": "CHLORPHENIRAMINE MALEATE"
  },
  {
    "form": "INHALATION POWDER, HARD CAPSULE",
    "brand": "ONBREZ BREEZHALER 150 MCG INHALATION POWDER, HARD CAPSULE",
    "route": "INHALATION",
    "substance": "INDACATEROL"
  },
  {
    "form": "POWDER FOR SOLUTION FOR INJECTION/INFUSION",
    "brand": "ONCASPAR 750 U/ML POWDER FOR SOLUTION FOR INJECTION/INFUSION",
    "route": "IV/IM",
    "substance": "PEGASPARGASE"
  },
  {
    "form": "ORODISPERSIBLE TABLET",
    "brand": "ONDA-DENK 4 MG ORODISPERSIBLE TABLET",
    "route": "ORAL",
    "substance": "ONDANSETRON BASE"
  },
  {
    "form": "ORODISPERSIBLE TABLET",
    "brand": "ONDA-DENK 8 MG ORODISPERSIBLE TABLET",
    "route": "ORAL",
    "substance": "ONDANSETRON BASE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "ONDAN 4 4 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ONDANSETRON"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "ONDAN 8 8 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ONDANSETRON"
  },
  {
    "form": "SOLUTION FOR INJECTION/INFUSION",
    "brand": "ONDANION 2 MG/ML SOLUTION FOR INJECTION/INFUSION",
    "route": "IV",
    "substance": "ONDANSETRON"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "ONDANSETRON 2 MG/ML SOLUTION FOR INJECTION",
    "route": "IV/IM",
    "substance": "ONDANSETRON HYDROCHLORIDE DIHYDRATE"
  },
  {
    "form": "TABLET",
    "brand": "ONGLYZA 5 MG TABLET",
    "route": "ORAL",
    "substance": "SAXAGLIPTIN"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "ONMADON 8 MG/4ML SOLUTION FOR INJECTION",
    "route": "IV /IM",
    "substance": "ONDANESTERON"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "ONSEN 2 MG/ML SOLUTION FOR INJECTION",
    "route": "IV",
    "substance": "ONDANSETRON"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "ONSITA 4 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ONDANSETRON"
  },
  {
    "form": "SYRUP",
    "brand": "ONSITA 4 MG/5ML SYRUP",
    "route": "ORAL",
    "substance": "ONDANSETRON HYDROCHLORIDE DIHYDRATE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "ONSITA 8 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ONDANSETRON"
  },
  {
    "form": "CONCENTRATE FOR SOLUTION FOR INFUSION",
    "brand": "OPDIVO 10 MG/ML CONCENTRATE FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "NIVOLUMAB"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "OPDUALAG 12/4 MG/ML SOLUTION FOR INJECTION",
    "route": "IV",
    "substance": "RELATLIMAB + NIVOLUMAB HISTIDINE"
  },
  {
    "form": "EYE DROPS",
    "brand": "OPHTAMOLOL 0.5 % EYE DROPS",
    "route": "OPHTHALMIC",
    "substance": "TIMOLOL MALEATE"
  },
  {
    "form": "CREAM",
    "brand": "OPIZOLE 1 % CREAM",
    "route": "TOPICAL",
    "substance": "CLOTRIMAZOLE"
  },
  {
    "form": "CREAM",
    "brand": "OPIZOLE-B 0.05 + 1 % CREAM",
    "route": "TOPICAL",
    "substance": "BETAMETHASONE DIPROPIONATE + CLOTRIMAZOLE"
  },
  {
    "form": "POWDER FOR SOLUTION FOR INFUSION",
    "brand": "OPRAZOLE 40 MG POWDER FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "OMEPRAZOLE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "OPSUMIT 10 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "MACITENTAN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "OPSYNVI 10/20 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "MACITENTAN + TADALAFIL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "OPSYNVI 10/40 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "MACITENTAN + TADALAFIL"
  },
  {
    "form": "EYE DROPS",
    "brand": "OPTICHLOR 0.5 % EYE DROPS",
    "route": "OPHTHALMIC",
    "substance": "CHLORAMPHENICOL"
  },
  {
    "form": "EYE DROPS",
    "brand": "OPTICIN 0.3 % EYE DROPS",
    "route": "OPHTHALMIC",
    "substance": "CIPROFLOXACIN"
  },
  {
    "form": "EYE OINTMENT",
    "brand": "OPTICYCLIN 1 % EYE OINTMENT",
    "route": "OPHTHALMIC",
    "substance": "TETRACYCLINE HCL"
  },
  {
    "form": "OPHTHALMIC SUSPENSION",
    "brand": "OPTIDEX T 0.3/0.1 %  OPHTHALMIC SUSPENSION",
    "route": "OPHTHALMIC",
    "substance": "TOBRAMYCIN + DEXAMETHASONE"
  },
  {
    "form": "EYE DROPS",
    "brand": "OPTIDRIN 20 MG/ML EYE DROPS",
    "route": "OPHTHALMIC",
    "substance": "SODIUM CROMOGLICATE"
  },
  {
    "form": "EYE DROPS",
    "brand": "OPTIFLOX 3 MG/ML EYE DROPS",
    "route": "OPHTHALMIC",
    "substance": "OFLOXACIN"
  },
  {
    "form": "EYE DROPS",
    "brand": "OPTIFRESH 1.4/0.6 % W/V EYE DROPS",
    "route": "OPHTHALMIC",
    "substance": "POLYVINYL ALCOHOL + POVIDONE K-29/32"
  },
  {
    "form": "VISCOUS EYE DROPS",
    "brand": "OPTIFUCIN 1 % VISCOUS EYE DROPS",
    "route": "OPHTHALMIC",
    "substance": "FUSIDIC ACID"
  },
  {
    "form": "EAR/EYE DROPS",
    "brand": "OPTIGENT 0.3 % EAR/EYE DROPS",
    "route": "OTIC/OPHTHALMIC",
    "substance": "GENTAMICIN SULFATE"
  },
  {
    "form": "EYE OINTMENT",
    "brand": "OPTIGENT 0.3 % EYE OINTMENT",
    "route": "OPHTHALMIC",
    "substance": "GENTAMICIN SULFATE"
  },
  {
    "form": "EYE DROPS",
    "brand": "OPTILONE 0.1 % EYE DROPS",
    "route": "OPHTHALMIC",
    "substance": "FLUOROMETHOLONE"
  },
  {
    "form": "GEL",
    "brand": "OPTIMAL 0.025 % GEL",
    "route": "TOPICAL",
    "substance": "TRETINOIN"
  },
  {
    "form": "CREAM",
    "brand": "OPTIMAL 0.05 % CREAM",
    "route": "TOPICAL",
    "substance": "TRETINOIN"
  },
  {
    "form": "EYE DROPS",
    "brand": "OPTIMOL 0.5 % EYE DROPS",
    "route": "OPHTHALMIC",
    "substance": "TIMOLOL MALEATE"
  },
  {
    "form": "EYE DROPS",
    "brand": "OPTIPRED 1 % EYE DROPS",
    "route": "OPHTHALMIC",
    "substance": "PREDNISOLONE ACETATE"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "OPTIRAY 300 300 MG/ML SOLUTION FOR INJECTION",
    "route": "INTRAVASCULAR",
    "substance": "IOVERSOL"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "OPTIRAY 350 350 MG/ML SOLUTION FOR INJECTION",
    "route": "INTRAVASCULAR",
    "substance": "IOVERSOL"
  },
  {
    "form": "EYE DROPS",
    "brand": "OPTIZOLIN 0.5/0.4 MG/ML EYE DROPS",
    "route": "OPHTHALMIC",
    "substance": "ANTAZOLINE HCL + TETRAHYDROZOLINE HCL"
  },
  {
    "form": "EYE DROPS",
    "brand": "OPTREX 13 % V/V EYE DROPS",
    "route": "OPHTHALMIC",
    "substance": "HAMAMELIS WATER"
  },
  {
    "form": "EYE LOTION",
    "brand": "OPTREX 13 % V/V EYE LOTION",
    "route": "OPHTHALMIC",
    "substance": "HAMAMELIS WATER"
  },
  {
    "form": "POWDER FOR ORAL SOLUTION",
    "brand": "ORALITE (ORAL REHYDRATION SALTS MIXTURE) 20/3.5/1.5/2.9 G POWDER FOR ORAL SOLUTION",
    "route": "ORAL",
    "substance": "DEXTROSE ANHYDROUS + SODIUM CHLORIDE + POTASSIUM CHLORIDE + SODIUM CITRATE DIHYDRATE"
  },
  {
    "form": "GARGLE/MOUTH WASH",
    "brand": "ORAXINE 0.2 % GARGLE/MOUTH WASH",
    "route": "ORAL",
    "substance": "CHLORHEXIDINE GLUCONATE"
  },
  {
    "form": "POWDER FOR CONCENTRATE FOR SOLUTION FOR INFUSION",
    "brand": "ORBACTIV 400 MG POWDER FOR CONCENTRATE FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "ORITAVANCIN"
  },
  {
    "form": "SYRUP",
    "brand": "OREXON 15 MG/5 ML SYRUP",
    "route": "ORAL",
    "substance": "PREDNISOLONE SODIUM PHOSPHATE"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "ORGALUTRAN 0.25 MG/0.5ML SOLUTION FOR INJECTION",
    "route": "SC",
    "substance": "GANIRELIX"
  },
  {
    "form": "TABLET",
    "brand": "ORGAMETRIL 5 MG TABLET",
    "route": "ORAL",
    "substance": "LYNESTRENOL"
  },
  {
    "form": "LOZENGES",
    "brand": "OROFAR 1/1 MG LOZENGES",
    "route": "ORAL",
    "substance": "BENZOXONIUM CHLORIDE + LIDOCAINE HCL"
  },
  {
    "form": "POWDER FOR ORAL SOLUTION",
    "brand": "ORS (ORAL REHYDRATION SALT) 3.5/1.5/2.9/20 G POWDER FOR ORAL SOLUTION",
    "route": "ORAL",
    "substance": "SODIUM CHLORIDE + POTASSIUM CHLORIDE + TRISODIUM CITRATE DIHYDRATE + ANHYDROUS DEXTROSE"
  },
  {
    "form": "POWDER FOR ORAL SOLUTION",
    "brand": "ORS NEW 0.52/0.30/0.58/2.7 G POWDER FOR ORAL SOLUTION",
    "route": "ORAL",
    "substance": "SODIUM CHLORIDE + POTASSIUM CHLORIDE + TRISODIUM CITRATE DIHYDRATE + ANHYDROUS DEXTROSE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "ORSERDU 345 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ELACESTRANT DIHYDROCHLORIDE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "ORSERDU 86 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ELACESTRANT DIHYDROCHLORIDE"
  },
  {
    "form": "DISPERSIBLE TABLET",
    "brand": "ORZIBAN  10 MG DISPERSIBLE TABLET",
    "route": "ORAL",
    "substance": "RIZATRIPTAN BENZOATE"
  },
  {
    "form": "DISPERSIBLE TABLET",
    "brand": "ORZIBAN  5 MG DISPERSIBLE TABLET",
    "route": "ORAL",
    "substance": "RIZATRIPTAN BENZOATE"
  },
  {
    "form": "CAPSULE",
    "brand": "OSELTA 75 MG CAPSULE",
    "route": "ORAL",
    "substance": "OSELTAMIVIR"
  },
  {
    "form": "CAPSULE",
    "brand": "OSELTAMIVIR PHOSPHATE 75 MG CAPSULE",
    "route": "ORAL",
    "substance": "OSELTAMIVIR PHOSPHATE"
  },
  {
    "form": "CAPSULE",
    "brand": "OSTEO-ALFA 0.25 MCG CAPSULE",
    "route": "ORAL",
    "substance": "ALFACALCIDOL"
  },
  {
    "form": "CAPSULE",
    "brand": "OSTEO-ALFA 1 MCG CAPSULE",
    "route": "ORAL",
    "substance": "ALFACALCIDOL"
  },
  {
    "form": "EAR DROPS",
    "brand": "OTOCOL 5/5 % EAR DROPS",
    "route": "OTIC",
    "substance": "CHLORAMPHENICOL + BENZOCAINE"
  },
  {
    "form": "TABLET",
    "brand": "OTRASA 100 MG TABLET",
    "route": "ORAL",
    "substance": "DASATINIB"
  },
  {
    "form": "TABLET",
    "brand": "OTRASA 50 MG TABLET",
    "route": "ORAL",
    "substance": "DASATINIB"
  },
  {
    "form": "TABLET",
    "brand": "OTRASA 70 MG TABLET",
    "route": "ORAL",
    "substance": "DASATINIB"
  },
  {
    "form": "NASAL SPRAY",
    "brand": "OTRI ALLERGY  50 MCG NASAL SPRAY",
    "route": "NASAL",
    "substance": "FLUTICASONE PROPIONATE"
  },
  {
    "form": "NASAL DROPS",
    "brand": "OTRIVIN 0.05 % NASAL DROPS",
    "route": "NASAL",
    "substance": "XYLOMETAZOLINE HCL"
  },
  {
    "form": "NASAL SPRAY",
    "brand": "OTRIVIN 0.05 % NASAL SPRAY",
    "route": "NASAL",
    "substance": "XYLOMETAZOLINE HCL"
  },
  {
    "form": "NASAL DROPS",
    "brand": "OTRIVIN 0.1 % NASAL DROPS",
    "route": "NASAL",
    "substance": "XYLOMETAZOLINE HCL"
  },
  {
    "form": "NASAL SPRAY",
    "brand": "OTRIVIN 0.1 % NASAL SPRAY",
    "route": "NASAL",
    "substance": "XYLOMETAZOLINE HCL"
  },
  {
    "form": "NASAL SPRAY",
    "brand": "OTRIVIN DUAL RELIEF 0.5/0.6 MG/ML NASAL SPRAY",
    "route": "NASAL",
    "substance": "XYLOMETAZOLINE HCL + IPRATROPIUM BROMIDE"
  },
  {
    "form": "METERED DOSE NASAL SPRAY",
    "brand": "OTRIVIN MENTHOL 0.1 % METERED DOSE NASAL SPRAY",
    "route": "NASAL",
    "substance": "XYLOMETAZOLINE HCL"
  },
  {
    "form": "TABLET",
    "brand": "OVA-MIT 50 MG TABLET",
    "route": "ORAL",
    "substance": "CLOMIFENE CITRATE"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "OVITRELLE 250 MCG/0.5ML SOLUTION FOR INJECTION",
    "route": "SC",
    "substance": "CHORIOGONADOTROPIN ALFA"
  },
  {
    "form": "CONCENTRATE FOR SOLUTION FOR INFUSION",
    "brand": "OXALIPLATIN EBEWE 5 MG/ML CONCENTRATE FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "OXALIPLATIN"
  },
  {
    "form": "TABLET FOR ORAL SUSPENSION",
    "brand": "OXBRYTA 300 MG TABLET FOR ORAL SUSPENSION",
    "route": "ORAL",
    "substance": "VOXELOTOR"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "OXBRYTA 500 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "VOXELOTOR"
  },
  {
    "form": "SOLUTION FOR INJECTION/INFUSION",
    "brand": "OXYCODONE KALCEKS 10 MG/ML SOLUTION FOR INJECTION/INFUSION",
    "route": "IV/SC",
    "substance": "OXYCODONE HCL"
  },
  {
    "form": "CONTROLLED RELEASE TABLET",
    "brand": "OXYCONTIN 10 MG CONTROLLED RELEASE TABLET",
    "route": "ORAL",
    "substance": "OXYCODONE HCL"
  },
  {
    "form": "CONTROLLED RELEASE TABLET",
    "brand": "OXYCONTIN 15 MG CONTROLLED RELEASE TABLET",
    "route": "ORAL",
    "substance": "OXYCODONE HCL"
  },
  {
    "form": "CONTROLLED RELEASE TABLET",
    "brand": "OXYCONTIN 20 MG CONTROLLED RELEASE TABLET",
    "route": "ORAL",
    "substance": "OXYCODONE HCL"
  },
  {
    "form": "CONTROLLED RELEASE TABLET",
    "brand": "OXYCONTIN 30 MG CONTROLLED RELEASE TABLET",
    "route": "ORAL",
    "substance": "OXYCODONE HCL"
  },
  {
    "form": "CONTROLLED RELEASE TABLET",
    "brand": "OXYCONTIN 40 MG CONTROLLED RELEASE TABLET",
    "route": "ORAL",
    "substance": "OXYCODONE HCL"
  },
  {
    "form": "CONTROLLED RELEASE TABLET",
    "brand": "OXYCONTIN 60 MG CONTROLLED RELEASE TABLET",
    "route": "ORAL",
    "substance": "OXYCODONE HCL"
  },
  {
    "form": "CONTROLLED RELEASE TABLET",
    "brand": "OXYCONTIN 80 MG CONTROLLED RELEASE TABLET",
    "route": "ORAL",
    "substance": "OXYCODONE HCL"
  },
  {
    "form": "INFUSION OR INJECTION",
    "brand": "OXYNORM  10 MG/ML INFUSION OR INJECTION",
    "route": "IV/SC",
    "substance": "OXYCODONE HYDROCHLORIDE"
  },
  {
    "form": "ORAL SOLUTION",
    "brand": "OXYNORM 1 MG/ML ORAL SOLUTION",
    "route": "ORAL",
    "substance": "OXYCODONE HCL"
  },
  {
    "form": "CAPSULE",
    "brand": "OXYNORM 10 MG CAPSULE",
    "route": "ORAL",
    "substance": "OXYCODONE HCL"
  },
  {
    "form": "CAPSULE",
    "brand": "OXYNORM 20 MG CAPSULE",
    "route": "ORAL",
    "substance": "OXYCODONE HCL"
  },
  {
    "form": "CAPSULE",
    "brand": "OXYNORM 5 MG CAPSULE",
    "route": "ORAL",
    "substance": "OXYCODONE HCL"
  },
  {
    "form": "ORAL SOLUTION",
    "brand": "OXYNORM CONCENTRATE 10 MG/ML ORAL SOLUTION",
    "route": "ORAL",
    "substance": "OXYCODONE HCL"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "OXYTOCIN  10 IU SOLUTION FOR INJECTION",
    "route": "IV",
    "substance": "OXYTOCIN ACETATE"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "OXYTOCIN  5 IU SOLUTION FOR INJECTION",
    "route": "IV",
    "substance": "OXYTOCIN ACETATE"
  },
  {
    "form": "CONCENTRATE FOR SOLUTION FOR INFUSION",
    "brand": "OXYTOFLEX 5 IU/ML CONCENTRATE FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "OXYTOCIN"
  },
  {
    "form": "SOLUTION FOR INJECTION IN PRE-FILLED PEN",
    "brand": "OZEMPIC 0.25 MG/0.19ML SOLUTION FOR INJECTION IN PRE-FILLED PEN",
    "route": "SC",
    "substance": "SEMAGLUTIDE"
  },
  {
    "form": "SOLUTION FOR INJECTION IN PRE-FILLED PEN",
    "brand": "OZEMPIC 0.5 MG/0.37ML SOLUTION FOR INJECTION IN PRE-FILLED PEN",
    "route": "SC",
    "substance": "SEMAGLUTIDE"
  },
  {
    "form": "SOLUTION FOR INJECTION IN PRE-FILLED PEN",
    "brand": "OZEMPIC 1 MG/0.74ML SOLUTION FOR INJECTION IN PRE-FILLED PEN",
    "route": "SC",
    "substance": "SEMAGLUTIDE"
  },
  {
    "form": "INTRAVITREAL IMPLANT IN APPLICATOR",
    "brand": "OZURDEX 700 MCG INTRAVITREAL IMPLANT IN APPLICATOR",
    "route": "INTRAVITREAL",
    "substance": "DEXAMETHASONE"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "PABAL RTS 100 MCG/ML SOLUTION FOR INJECTION",
    "route": "IV/IM",
    "substance": "CARBETOCIN"
  },
  {
    "form": "ORAL SOLUTION",
    "brand": "PANA COUGH EXPECTORANT 1.25/30/100 MG/5ML ORAL SOLUTION",
    "route": "ORAL",
    "substance": "TRIPROLIDINE HCL + PSEUDOEPHEDRINE HCL + GUAIFENESIN"
  },
  {
    "form": "TABLET",
    "brand": "PANADOL ACTIFAST 500 MG TABLET",
    "route": "ORAL",
    "substance": "PARACETAMOL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "PANADOL ADVANCE 500 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "PARACETAMOL"
  },
  {
    "form": "ORAL SUSPENSION",
    "brand": "PANADOL BABY & INFANT 120 MG/5ML ORAL SUSPENSION",
    "route": "ORAL",
    "substance": "PARACETAMOL"
  },
  {
    "form": "ELIXIR",
    "brand": "PANADOL CHILDERN'S 240 MG/5ML ELIXIR",
    "route": "ORAL",
    "substance": "PARACETAMOL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "PANADOL COLD & FLU ALL IN ONE 250/5/100 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "PARACETAMOL + PHENYLEPHRINE HCL + GUAIFENESIN"
  },
  {
    "form": "CAPLETS",
    "brand": "PANADOL COLD & FLU DAY 500/25/5 MG CAPLETS",
    "route": "ORAL",
    "substance": "PARACETAMOL + CAFFEINE + PHENYLEPHRINE HCL"
  },
  {
    "form": "TABLET",
    "brand": "PANADOL COLD & FLU NIGHT RELIEF PE 500/2/5 MG TABLET",
    "route": "ORAL",
    "substance": "PARACETAMOL + CHLORPHENIRAMINE MALEATE + PHENYLEPHRINE HCL"
  },
  {
    "form": "POWDER FOR ORAL SOLUTION",
    "brand": "PANADOL COLD & FLU VAPOUR RELEASE + DECONGESTANT 600/10 MG POWDER FOR ORAL SOLUTION",
    "route": "ORAL",
    "substance": "PARACETAMOL + PHENYLEPHRINE HCL"
  },
  {
    "form": "TABLET",
    "brand": "PANADOL COLD AND FLU 500/2/30 MG TABLET",
    "route": "ORAL",
    "substance": "PARACETAMOL + CHLORPHENIRAMINE MALEATE + PSEUDOEPHEDRINE HCL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "PANADOL EXTRA WITH OPTIZORB 500/65 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "PARACETAMOL + CAFFEINE"
  },
  {
    "form": "TABLET",
    "brand": "PANADOL JOINT 665 MG TABLET",
    "route": "ORAL",
    "substance": "PARACETAMOL"
  },
  {
    "form": "CAPLET",
    "brand": "PANADOL MIGRAINE 250/65/250 MG CAPLET",
    "route": "ORAL",
    "substance": "PARACETAMOL + CAFFEINE + ACETYLSALICYLIC ACID"
  },
  {
    "form": "CAPLET",
    "brand": "PANADOL NIGHT 500/25 MG CAPLET",
    "route": "ORAL",
    "substance": "PARACETAMOL + DIPHENHYDRAMINE HCL"
  },
  {
    "form": "TABLET",
    "brand": "PANADOL SINUS 500/30 MG TABLET",
    "route": "ORAL",
    "substance": "PARACETAMOL + PSEUDOEPHEDRINE HCL"
  },
  {
    "form": "TABLET",
    "brand": "PANADOL SINUS RELIEF PE 500/5 MG TABLET",
    "route": "ORAL",
    "substance": "PARACETAMOL + PHENYLEPHRINE HCL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "PANADOL WOMAN 500/10 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "PARACETAMOL + HYOSCINE BUTYLBROMIDE"
  },
  {
    "form": "SUPPOSITORY",
    "brand": "PANADREX 125 MG SUPPOSITORY",
    "route": "RECTAL",
    "substance": "PARACETAMOL"
  },
  {
    "form": "SUPPOSITORY",
    "brand": "PANADREX 250 MG SUPPOSITORY",
    "route": "RECTAL",
    "substance": "PARACETAMOL"
  },
  {
    "form": "SYRUP",
    "brand": "PANADREX BABY AND INFANT 120 MG/5ML SYRUP",
    "route": "ORAL",
    "substance": "PARACETAMOL"
  },
  {
    "form": "ORAL DROPS",
    "brand": "PANADREX DROPS 100 MG/ML ORAL DROPS",
    "route": "ORAL",
    "substance": "PARACETAMOL"
  },
  {
    "form": "TABLET",
    "brand": "PANADREX MAX 500/65 MG TABLET",
    "route": "ORAL",
    "substance": "PARACETAMOL + CAFFEINE"
  },
  {
    "form": "TABLET",
    "brand": "PANADREX PURE 500 MG TABLET",
    "route": "ORAL",
    "substance": "PARACETAMOL"
  },
  {
    "form": "TABLET",
    "brand": "PANALIFE  500 MG TABLET",
    "route": "ORAL",
    "substance": "PARACETAMOL"
  },
  {
    "form": "SYRUP",
    "brand": "PANALIFE 120 MG/5ML SYRUP",
    "route": "ORAL",
    "substance": "PARACETAMOL"
  },
  {
    "form": "SYRUP",
    "brand": "PANALIFE 250 MG/5ML SYRUP",
    "route": "ORAL",
    "substance": "PARACETAMOL"
  },
  {
    "form": "TABLET",
    "brand": "PANALIFE 500 MG TABLET",
    "route": "ORAL",
    "substance": "PARACETAMOL"
  },
  {
    "form": "SOLUTION FOR INFUSION",
    "brand": "PANAMOL 10 MG/ML SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "PARACETAMOL"
  },
  {
    "form": "SYRUP",
    "brand": "PANDA  125 MG/5ML SYRUP",
    "route": "ORAL",
    "substance": "ACETAMINOPHEN"
  },
  {
    "form": "CAPLET",
    "brand": "PANDA 500 MG CAPLET",
    "route": "ORAL",
    "substance": "ACETAMINOPHEN"
  },
  {
    "form": "TABLET",
    "brand": "PANDA ADVANCE 500 MG TABLET",
    "route": "ORAL",
    "substance": "PARACETAMOL"
  },
  {
    "form": "CAPLET",
    "brand": "PANDA EXTRA 500/65 MG CAPLET",
    "route": "ORAL",
    "substance": "PARACETAMOL + CAFFEINE"
  },
  {
    "form": "TABLET",
    "brand": "PANDA NIGHT 500/25 MG TABLET",
    "route": "ORAL",
    "substance": "PARACETAMOL + DIPHENHYDRAMINE HCL"
  },
  {
    "form": "SYRUP",
    "brand": "PANDA SIX PLUS 250 MG/5ML SYRUP",
    "route": "ORAL",
    "substance": "ACETAMINOPHEN"
  },
  {
    "form": "CAPLET",
    "brand": "PANDA STRONG 1000 MG CAPLET",
    "route": "ORAL",
    "substance": "ACETAMINOPHEN"
  },
  {
    "form": "TABLET",
    "brand": "PANDA ZOKAM 500/5 MG TABLET",
    "route": "ORAL",
    "substance": "PARACETAMOL + PHENYLEPHRINE HCL"
  },
  {
    "form": "SYRUP",
    "brand": "PANDA-H 120 MG/5ML SYRUP",
    "route": "ORAL",
    "substance": "PARACETAMOL + DIPHENHYDRAMINE HCL"
  },
  {
    "form": "CREAM",
    "brand": "PANDERM   CREAM",
    "route": "TOPICAL",
    "substance": "GRAMICIDIN 0.25MG/G + NEOMYCIN SULFATE 2.5MG/G + NYSTATIN 100000IU/G + TRIAMCINOLONE ACETONIDE1MG/G"
  },
  {
    "form": "OINTMENT",
    "brand": "PANDERM 0.416/2.272/0.1/0.025 G/100G OINTMENT",
    "route": "TOPICAL",
    "substance": "GRAMICIDIN 0.25MG/G + NEOMYCIN SULFATE 4.16MG/G + NYSTATIN 22.72MG/G + TRIAMCINOLONE ACETONIDE 1MG/G"
  },
  {
    "form": "CAPSULE",
    "brand": "PANGESIC 250 MG CAPSULE",
    "route": "ORAL",
    "substance": "MEFENAMIC ACID"
  },
  {
    "form": "TABLET",
    "brand": "PANTOLOC 40 MG TABLET",
    "route": "ORAL",
    "substance": "PANTOPRAZOLE SODIUM SESQUIHYDRATE"
  },
  {
    "form": "ENTERIC COATED TABLET",
    "brand": "PANTOMAX 20 MG ENTERIC COATED TABLET",
    "route": "ORAL",
    "substance": "PANTOPRAZOLE"
  },
  {
    "form": "ENTERIC COATED TABLET",
    "brand": "PANTOMAX 40 MG ENTERIC COATED TABLET",
    "route": "ORAL",
    "substance": "PANTOPRAZOLE"
  },
  {
    "form": "DELAYED RELEASE TABLET",
    "brand": "PANTONEX DR-40 40 MG DELAYED RELEASE TABLET",
    "route": "ORAL",
    "substance": "PANTOPRAZOLE"
  },
  {
    "form": "POWDER FOR SOLUTION FOR INJECTION",
    "brand": "PANTONIX 40 MG POWDER FOR SOLUTION FOR INJECTION",
    "route": "IV",
    "substance": "PANTOPRAZOLE"
  },
  {
    "form": "POWDER FOR SOLUTION FOR INJECTION",
    "brand": "PANTOPRAZOL SANDOZ 40 MG POWDER FOR SOLUTION FOR INJECTION",
    "route": "IV",
    "substance": "PANTOPRAZOLE SODIUM"
  },
  {
    "form": "TABLET",
    "brand": "PANTOR 20 MG TABLET",
    "route": "ORAL",
    "substance": "PANTOPRAZOLE"
  },
  {
    "form": "TABLET",
    "brand": "PANTOR 40 MG TABLET",
    "route": "ORAL",
    "substance": "PANTOPRAZOLE"
  },
  {
    "form": "ENTERIC COATED TABLET",
    "brand": "PANTOVER 40 MG ENTERIC COATED TABLET",
    "route": "ORAL",
    "substance": "PANTOPRAZOLE"
  },
  {
    "form": "GASTRO RESISTANT TABLET",
    "brand": "PANTOZOL 20 MG GASTRO RESISTANT TABLET",
    "route": "ORAL",
    "substance": "PANTOPRAZOLE SODIUM SESQUIHYDRATE"
  },
  {
    "form": "GASTRO RESISTANT TABLET",
    "brand": "PANTOZOL 40 MG GASTRO RESISTANT TABLET",
    "route": "ORAL",
    "substance": "PANTOPRAZOLE SODIUM SESQUIHYDRATE"
  },
  {
    "form": "GASTRO RESISTANT TABLET",
    "brand": "PANTOZYN-20 20 MG GASTRO RESISTANT TABLET",
    "route": "ORAL",
    "substance": "PANTOPRAZOLE SODIUM SESQUIHYDRATE"
  },
  {
    "form": "GASTRO RESISTANT TABLET",
    "brand": "PANTOZYN-40 40 MG GASTRO RESISTANT TABLET",
    "route": "ORAL",
    "substance": "PANTOPRAZOLE SODIUM SESQUIHYDRATE"
  },
  {
    "form": "HARD CAPSULE",
    "brand": "PAPILLIO 100 MG HARD CAPSULE",
    "route": "ORAL",
    "substance": "PALBOCICLIB"
  },
  {
    "form": "HARD CAPSULE",
    "brand": "PAPILLIO 125 MG HARD CAPSULE",
    "route": "ORAL",
    "substance": "PALBOCICLIB"
  },
  {
    "form": "HARD CAPSULE",
    "brand": "PAPILLIO 75 MG HARD CAPSULE",
    "route": "ORAL",
    "substance": "PALBOCICLIB"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "PAQUIX 2.5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "APIXABAN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "PAQUIX 5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "APIXABAN"
  },
  {
    "form": "SOLUTION FOR INFUSION",
    "brand": "PARACETAMOL B. BRAUN 10 MG/ML SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "PARACETAMOL"
  },
  {
    "form": "SOLUTION FOR INFUSION",
    "brand": "PARACETAMOL KABI 10 MG/ML SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "PARACETAMOL"
  },
  {
    "form": "SOLUTION FOR INFUSION",
    "brand": "PARACETAMOL PHARCO B INTERNATIONAL 1 G/100ML SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "PARACETAMOL"
  },
  {
    "form": "SOLUTION FOR INFUSION",
    "brand": "PARACETOL 10 MG/ML SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "PARACETAMOL"
  },
  {
    "form": "POWDER FOR SOLUTION FOR INJECTION",
    "brand": "PARALOK 40 MG POWDER FOR SOLUTION FOR INJECTION",
    "route": "IV",
    "substance": "PANTOPRAZOLE"
  },
  {
    "form": "GASTRO RESISTANT TABLET",
    "brand": "PARIET 20 MG GASTRO RESISTANT TABLET",
    "route": "ORAL",
    "substance": "RABEPRAZOLE SODIUM"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "PARIN E 20/0.2 MG/ML SOLUTION FOR INJECTION",
    "route": "SC",
    "substance": "ENOXAPARIN SODIUM"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "PARIN E 40/0.4 MG/ML SOLUTION FOR INJECTION",
    "route": "SC",
    "substance": "ENOXAPARIN SODIUM"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "PARIN E 60/0.6 MG/ML SOLUTION FOR INJECTION",
    "route": "SC",
    "substance": "ENOXAPARIN SODIUM"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "PARIN E 80/0.8 MG/ML SOLUTION FOR INJECTION",
    "route": "SC",
    "substance": "ENOXAPARIN SODIUM"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "PASCORBIN 150 MG/ML SOLUTION FOR INJECTION",
    "route": "IV",
    "substance": "ASCORBIC ACID"
  },
  {
    "form": "EYE DROPS",
    "brand": "PATADAY 0.2 % EYE DROPS",
    "route": "OPTHALMIC",
    "substance": "OLOPATADINE HCL"
  },
  {
    "form": "EYE DROPS",
    "brand": "PATANOL 0.1 % EYE DROPS",
    "route": "OPTHALMIC",
    "substance": "OLOPATADINE HCL"
  },
  {
    "form": "RECTAL CREAM",
    "brand": "PATIOX  0.3/1.5 % RECTAL CREAM",
    "route": "TOPICAL",
    "substance": "NIFEDIPINE + LIDOCAINE"
  },
  {
    "form": "FILM-COATED TABLET",
    "brand": "PAXAS 2.5 MG FILM-COATED TABLET",
    "route": "ORAL",
    "substance": "APIXABAN"
  },
  {
    "form": "FILM-COATED TABLET",
    "brand": "PAXAS 5 MG FILM-COATED TABLET",
    "route": "ORAL",
    "substance": "APIXABAN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "PAXITAB 20 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "PAROXETINE HCL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "PAXITAB 40 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "PAROXETINE HCL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "PAXLOVID 150/100 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "NIRMATRELVIR + RITONAVIR"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "PAZITORZ 200 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "PAZOPANIB HCL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "PAZITORZ 400 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "PAZOPANIB HCL"
  },
  {
    "form": "SYRUP",
    "brand": "PECTOMED 100/30/1.25 MG/5ML SYRUP",
    "route": "ORAL",
    "substance": "GUAIFENESIN + PSEUDOEPHEDRINE HCL + TRIPROLIDINE HCL"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "PEDEA 5 MG/ML SOLUTION FOR INJECTION",
    "route": "IV",
    "substance": "IBUPROFEN"
  },
  {
    "form": "CAPSULE",
    "brand": "PEDEXA 200 MG CAPSULE",
    "route": "ORAL",
    "substance": "CELECOXIB"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "PEDOVEX 75 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "CLOPIDOGREL BISULFATE"
  },
  {
    "form": "POWDER FOR ORAL SOLUTION",
    "brand": "PEGLEC 137.15 G POWDER FOR ORAL SOLUTION",
    "route": "ORAL",
    "substance": "POLYETHYLENE GLYCOL 118G + POTASSIUM CHLORIDE 1.484G + SODIUM BICARBONATE 3.37G + SODIUM CHLORIDE 2.93G + SODIUM SULFATE ANHYDROUS 11.36G"
  },
  {
    "form": "TABLET",
    "brand": "PEMAZYRE 13.5 MG TABLET",
    "route": "ORAL",
    "substance": "PEMIGATINIB"
  },
  {
    "form": "TABLET",
    "brand": "PEMAZYRE 4.5 MG TABLET",
    "route": "ORAL",
    "substance": "PEMIGATINIB"
  },
  {
    "form": "TABLET",
    "brand": "PEMAZYRE 9 MG TABLET",
    "route": "ORAL",
    "substance": "PEMIGATINIB"
  },
  {
    "form": "LYOPHILIZED POWDER FOR INJECTION",
    "brand": "PEMETREXED KOANAA  100 MG LYOPHILIZED POWDER FOR INJECTION",
    "route": "IV",
    "substance": "PEMETREXED"
  },
  {
    "form": "LYOPHILIZED POWDER FOR INJECTION",
    "brand": "PEMETREXED KOANAA  500 MG LYOPHILIZED POWDER FOR INJECTION",
    "route": "IV",
    "substance": "PEMETREXED"
  },
  {
    "form": "POWDER FOR CONCENTRATE FOR SOLUTION FOR INFUSION",
    "brand": "PEMETREXED SPC 500 MG POWDER FOR CONCENTRATE FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "PEMETREXED"
  },
  {
    "form": "ORODISPERSIBLE TABLET",
    "brand": "PENETRO 10 MG ORODISPERSIBLE TABLET",
    "route": "ORAL",
    "substance": "VARDENAFIL HYDROCHLORIDE TRIHYDRATE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "PENETRO 20 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "VARDENAFIL HYDROCHLORIDE TRIHYDRATE"
  },
  {
    "form": "SOLUTION FOR INFUSION",
    "brand": "PENTAGLOBIN 50 MG/ML SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "HUMAN PLASMA PROTEIN 50MG, OF WHICH IMMUNOGLOBULIN AT LEAST 95% IGM 6MG, IGA 6MG, IGG 38MG PER ML"
  },
  {
    "form": "PROLONGED RELEASE GRANULES",
    "brand": "PENTASA 1 G PROLONGED RELEASE GRANULES",
    "route": "ORAL",
    "substance": "MESALAZINE"
  },
  {
    "form": "SUPPOSITORY",
    "brand": "PENTASA 1 G SUPPOSITORY",
    "route": "RECTAL",
    "substance": "MESALAZINE"
  },
  {
    "form": "ENEMA",
    "brand": "PENTASA 1 G/100ML ENEMA",
    "route": "RECTAL",
    "substance": "MESALAZINE"
  },
  {
    "form": "PROLONGED RELEASE GRANULES",
    "brand": "PENTASA 4 G PROLONGED RELEASE GRANULES",
    "route": "ORAL",
    "substance": "MESALAZINE"
  },
  {
    "form": "PROLONGED RELEASE TABLET",
    "brand": "PENTASA 500 MG PROLONGED RELEASE TABLET",
    "route": "ORAL",
    "substance": "MESALAZINE"
  },
  {
    "form": "PROLONGED RELEASE GRANULES",
    "brand": "PENTASA XTEND 2 G PROLONGED RELEASE GRANULES",
    "route": "ORAL",
    "substance": "MESALAZINE"
  },
  {
    "form": "POWDER AND SUSPENSION FOR SUSPENSION FOR INJECTION",
    "brand": "PENTAXIM    POWDER AND SUSPENSION FOR SUSPENSION FOR INJECTION",
    "route": "IM",
    "substance": "DIPHTHERIA TOXOID NOT LESS THAN 20 IU (30 LF) \nTETANUS TOXOID NOT LESS THAN 40 IU (10 LF) \nBORDETELLA PERTUSSIS ANTIGENS \nPERTUSSIS TOXOID 25 MICROGRAMS \nFILAMENTOUS HAEMAGGLUTININ 25 MICROGRAMS \nPOLIOVIRUS (INACTIVATED) \nTYPE 1 (MAHONEY) 29 D-ANTIGEN UNITS\nTYPE 2 (MEF-1) 7 D-ANTIGEN UNITS \nTYPE 3 (SAUKETT) 26 D-ANTIGEN UNITS \nHAEMOPHILUS INFLUENZAE TYPE B POLYSACCHARIDE 10 MICROGRAMS  \nCONJUGATED TO TETANUS PROTEIN 18-30 MICROGRAMS"
  },
  {
    "form": "CAPSULE",
    "brand": "PEPTAZOLE 30 MG CAPSULE",
    "route": "ORAL",
    "substance": "LANSOPRAZOLE"
  },
  {
    "form": "FILM -COATED TABLET",
    "brand": "PEPTISITA-M 50/1000 MG FILM -COATED TABLET",
    "route": "ORAL",
    "substance": "SITAGLIPTIN HYDROCHLORIDE + METFORMIN HYDROCHLORIDE"
  },
  {
    "form": "FILM -COATED TABLET",
    "brand": "PEPTISITA-M 50/500 MG FILM -COATED TABLET",
    "route": "ORAL",
    "substance": "SITAGLIPTIN HYDROCHLORIDE + METFORMIN HYDROCHLORIDE"
  },
  {
    "form": "FILM -COATED TABLET",
    "brand": "PEPTISITA-M 50/850 MG FILM -COATED TABLET",
    "route": "ORAL",
    "substance": "SITAGLIPTIN HYDROCHLORIDE + METFORMIN HYDROCHLORIDE"
  },
  {
    "form": "POWDER FOR SOLUTION FOR INJECTION/INFUSION",
    "brand": "PEPTIX 40 MG POWDER FOR SOLUTION FOR INJECTION/INFUSION",
    "route": "IV",
    "substance": "ESOMEPRAZOLE"
  },
  {
    "form": "TABLET",
    "brand": "PEPTOMET 10 MG TABLET",
    "route": "ORAL",
    "substance": "DOMPERIDONE"
  },
  {
    "form": "TOPICAL SOLUTION",
    "brand": "PERFORMA EXTRA STRENGTH 0.05 G/ML TOPICAL SOLUTION",
    "route": "TOPICAL",
    "substance": "MINOXIDIL"
  },
  {
    "form": "POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "brand": "PERGOVERIS 150/75 IU POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "route": "SC",
    "substance": "FOLLITROPIN ALFA + LUTROPIN ALFA"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "PERGOVERIS 300/150 IU/0.48ML SOLUTION FOR INJECTION",
    "route": "SC",
    "substance": "FOLLITROPIN ALFA + LUTROPIN ALFA"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "PERGOVERIS 450/225 IU/0.72ML SOLUTION FOR INJECTION",
    "route": "SC",
    "substance": "FOLLITROPIN ALFA + LUTROPIN ALFA"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "PERGOVERIS 900/450 IU/1.44ML SOLUTION FOR INJECTION",
    "route": "SC",
    "substance": "FOLLITROPIN ALFA + LUTROPIN ALFA"
  },
  {
    "form": "TABLET",
    "brand": "PERIACTIN 4 MG TABLET",
    "route": "ORAL",
    "substance": "CYPROHEPTADINE"
  },
  {
    "form": "EMULSION FOR INFUSION",
    "brand": "PERI-OLIMEL N4 E EMULSION FOR INFUSION 4 G/L EMULSION FOR INFUSION",
    "route": "IV",
    "substance": "ALANINE 5.50G+ ARGININE 3.72G+ ASPARTIC ACID 1.10G+ GLUTAMIC ACID 1.90G+ GLYCINE 2.63G+ HISTIDINE 2.26G+ ISOLEUCINE 1.90G+ LEUCINE 2.63G+ LYSINE 4.21G+ METHIONINE 1.90G+ PHENYLALANINE 2.63G+ PROLINE 2.26G+ SERINE 1.50G+ THREONINE 1.90G+ TRYPTOPHAN 0.64G+ TYROSINE 0.10G+ VALINE 2.43G+ SODIUM ACETATE TRIHYDRATE 1.73G+ SODIUM GLYCEROPHOSPHATE, HYDRATED 2.87G+ POTASSIUM CHLORIDE 1.79G+ MAGNESIUM CHLORIDE HEXAHYDRATE 0.67G+ CALCIUM CHLORIDE DEHYDRATE 0.44G+ GLUCOSE MONOHYDRATE 123.75G+ OLIVE OIL REFINED + SOYABEAN OIL REFINED  45.00G"
  },
  {
    "form": "EMULSION FOR INFUSION",
    "brand": "PERI-OLIMEL N4 E EMULSION FOR INFUSION 4 G/L EMULSION FOR INFUSION",
    "route": "IV",
    "substance": "ALANINE 7.33G+ ARGININE 4.96G+ ASPARTIC ACID 1.46G+ GLUTAMIC ACID 2.53G+ GLYCINE 3.51G+ HISTIDINE 3.02G+ ISOLEUCINE 2.53G+ LEUCINE 3.51G+ LYSINE 5.62G+ METHIONINE 2.53G+ PHENYLALANINE 3.51G+ PROLINE 3.02G+ SERINE 2.00G+ THREONINE 2.53G+ TRYPTOPHAN 0.85G+ TYROSINE 0.13G+ VALINE 3.24G+ SODIUM ACETATE TRIHYDRATE 2.31G + SODIUM GLYCEROPHOSPHATE HYDRATED 3.82G+ POTASSIUM CHLORIDE 2.38G+ MAGNESIUM CHLORIDE HEXAHYDRATE 0.90G+ CALCIUM CHLORIDE DEHYDRATE 0.59G + GLUCOSE MONOHYDRATE 165.00G+ OLIVE OIL REFINED + SOYABEAN OIL REFINED  60.00G"
  },
  {
    "form": "CONCENTRATE FOR SOLUTION FOR INFUSION",
    "brand": "PERJETA 420 MG CONCENTRATE FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "PERTUZUMAB"
  },
  {
    "form": "HARD CAPSULE",
    "brand": "PERMIXON 160 MG HARD CAPSULE",
    "route": "ORAL",
    "substance": "SERENOA REPENS"
  },
  {
    "form": "SUGAR COATED TABLET",
    "brand": "PEROFEN 200 MG SUGAR COATED TABLET",
    "route": "ORAL",
    "substance": "IBUPROFEN"
  },
  {
    "form": "SUGAR COATED TABLET",
    "brand": "PEROFEN 400 MG SUGAR COATED TABLET",
    "route": "ORAL",
    "substance": "IBUPROFEN"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "PETHIDINE 100 MG/2ML SOLUTION FOR INJECTION",
    "route": "IV/IM/SC",
    "substance": "PETHIDINE HCL"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "PETHIDINE 50 MG/ML SOLUTION FOR INJECTION",
    "route": "IV/IM/SC",
    "substance": "PETHIDINE HCL"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "PETHISOM 100 MG/2ML SOLUTION FOR INJECTION",
    "route": "IV/IM/SC",
    "substance": "PETHIDINE HCL"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "PETHISOM 50 MG/ML SOLUTION FOR INJECTION",
    "route": "IV/IM/SC",
    "substance": "PETHIDINE HCL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "PEXAPAN 2.5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "APIXABAN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "PEXAPAN 5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "APIXABAN"
  },
  {
    "form": "SOLUTION FOR INFUSION/ORAL SOLUTION",
    "brand": "PEYONA 20 MG/ML SOLUTION FOR INFUSION/ORAL SOLUTION",
    "route": "IV/ORAL",
    "substance": "CAFFEINE CITRATE"
  },
  {
    "form": "POWDER",
    "brand": "PHARMASIN-S 98.5 % W/W POWDER",
    "route": "ORAL/RECTAL",
    "substance": "SODIUM POLYSTYRENE SULPHONATE"
  },
  {
    "form": "EYE OINTMENT",
    "brand": "PHENICOL 1 % EYE OINTMENT",
    "route": "OPHTHALMIC",
    "substance": "CHLORAMPHENICOL"
  },
  {
    "form": "EYE DROPS",
    "brand": "PHENICOL 5 MG/ML EYE DROPS",
    "route": "OPHTHALMIC",
    "substance": "CHLORAMPHENICOL"
  },
  {
    "form": "EYE DROPS",
    "brand": "PHENIDEX 0.1/0.50 % EYE DROPS",
    "route": "OPHTHALMIC",
    "substance": "DEXAMETHASONE + CHLORAMPHENICOL"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "PHENOBARBITAL SODIUM 200 MG/ML SOLUTION FOR INJECTION",
    "route": "IV/IM/SC",
    "substance": "PHENOBARBITAL SODIUM"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "PHENTOLEP 250 MG/5ML SOLUTION FOR INJECTION",
    "route": "IV",
    "substance": "PHENYTOIN SODIUM"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "PHESGO 1200/600 MG SOLUTION FOR INJECTION",
    "route": "SC",
    "substance": "PERTUZUMAB + TRASTUZUMAB"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "PHESGO 600/600 MG SOLUTION FOR INJECTION",
    "route": "SC",
    "substance": "PERTUZUMAB + TRASTUZUMAB"
  },
  {
    "form": "SOLUTION FOR HAEMODIALYSIS/HAEMOFILTRATION",
    "brand": "PHOXILIUM 1.2 MMOL/L  SOLUTION FOR HAEMODIALYSIS/HAEMOFILTRATION",
    "route": "IV",
    "substance": "SODIUM CHLORIDE + MAGNESIUM CHLORIDE HEXAHYDRATE + CALCIUM CHLORIDE DIHYDRATE + DISODIUM PHOSPHATE DIHYDRATE + SODIUM BICARBONATE, POTASSIUM CHLORIDE"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "PHYOGIDON 250 MG/5ML SOLUTION FOR INJECTION",
    "route": "IV",
    "substance": "PHENYTOIN SODIUM"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "PHYSIOTENS 0.2 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "MOXONIDINE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "PHYSIOTENS 0.4 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "MOXONIDINE"
  },
  {
    "form": "SOLUTION FOR INJECTION/INFUSION",
    "brand": "PIASKY 340 MG/2ML SOLUTION FOR INJECTION/INFUSION",
    "route": "IV/SC",
    "substance": "CROVALIMAB"
  },
  {
    "form": "POWDER FOR ORAL SOLUTION",
    "brand": "PICOPREP 0.01/3.5/12 G POWDER FOR ORAL SOLUTION",
    "route": "ORAL",
    "substance": "SODIUM PICOSULFATE + LIGHT MAGNESIUM OXIDE + CITRIC ACID ANHYDROUS"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "PIFELTRO 100 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "DORAVIRINE"
  },
  {
    "form": "CREAM",
    "brand": "PILOCIN 5/2 % CREAM",
    "route": "RECTAL",
    "substance": "TRIBENOSIDE + LIDOCAINE HCL"
  },
  {
    "form": "POWDER FOR SOLUTION FOR INFUSION",
    "brand": "PIPERACILLIN-TAZOBACTAM SANDOZ 4.5 G POWDER FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "PIPERACILLIN SODIUM + TAZOBACTAM SODIUM"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "PIQRAY 250 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ALPELISIB"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "PIQRAY 300 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ALPELISIB"
  },
  {
    "form": "TABLET",
    "brand": "PIXAR 2.5 MG TABLET",
    "route": "ORAL",
    "substance": "APIXABAN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "PLAGRIL 75 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "CLOPIDOGREL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "PLAQUENIL 200 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "HYDROXYCHLOROQUINE SULPHATE"
  },
  {
    "form": "SOLUTION FOR INFUSION",
    "brand": "PLASMEX 6 % SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "HYDROXYETHYL STARCH 6%"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "PLAVIX 300 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "CLOPIDOGREL BISULFATE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "PLAVIX 75 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "CLOPIDOGREL BISULFATE"
  },
  {
    "form": "CAPSULE",
    "brand": "PLEXCIB 200 MG CAPSULE",
    "route": "ORAL",
    "substance": "CELECOXIB"
  },
  {
    "form": "CREAM",
    "brand": "PLIAGLIS 7/7 % CREAM",
    "route": "TOPICAL",
    "substance": "LIDOCAINE + TETRACAINE"
  },
  {
    "form": "ORAL DROPS",
    "brand": "PMOL 100 MG/ML ORAL DROPS",
    "route": "ORAL",
    "substance": "PARACETAMOL"
  },
  {
    "form": "SYRUP",
    "brand": "PMOL 120 MG/5ML SYRUP",
    "route": "ORAL",
    "substance": "PARACETAMOL"
  },
  {
    "form": "CAPLET",
    "brand": "PMOL 500 MG CAPLET",
    "route": "ORAL",
    "substance": "PARACETAMOL"
  },
  {
    "form": "EFFERVESCENT TABLET",
    "brand": "PMOL FIZZ 500 MG EFFERVESCENT TABLET",
    "route": "ORAL",
    "substance": "PARACETAMOL"
  },
  {
    "form": "SUSPENSION FOR INJECTION",
    "brand": "PNEUMOSIL   SUSPENSION FOR INJECTION",
    "route": "IM",
    "substance": "PNEUMOCOCCAL POLYSACCHRIDE CONJUGATE\nEACH DOSE OF 0.5ML CONTAINS: SACCHARIDE FOR SEROTYPES 1, 5, 9V, 14, 19A, 19F, 23F, 7F, 6A (2MCG EACH). SACCHARIDE FOR SEROTYPE 6B (4MCG). CONJUGATED TO CRM197 CARRIER PROTEIN (19-48MCG)."
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "PNEUMOVAX 23   SOLUTION FOR INJECTION",
    "route": "IM/SC",
    "substance": "PURIFIED CAPSULAR POLYSACCHARIDES FROM THE 23 MOST PREVALENT OR INVASIVE SEROTYPES OF STREPTOCOCCUS PNEUMONIA:\n25MCG (PER 0.5ML DOSE) OF EACH OF 23 PNEUMOCOCCAL POLYSACCHARIDE DANISH TYPES 1, 2, 3, 4, 5, 6B, 7F, 8, 9N, 9V, 10A, 11A, 12F, 14, 15B, 17F, 18C, 19A, 19F, 20, 22F, 23F, 33F"
  },
  {
    "form": "POWDER FOR SOLUTION FOR INFUSION",
    "brand": "PODOXRED 500 MG POWDER FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "PEMETREXED"
  },
  {
    "form": "ORAL SOLUTION",
    "brand": "POLIOMYELITIS VACCINE (ORAL) BIVALENT TYPE 1 & 3, 1ML (10 DOSES)   ORAL SOLUTION",
    "route": "ORAL",
    "substance": "POLIO VIRUS (SABIN) TYPE 1 (WHO) ≥10 6.0 CCID50 AND POLIO VIRUS (SABIN) TYPE 3 (WHO) ≥10 5.8 CCID50"
  },
  {
    "form": "ORAL SOLUTION",
    "brand": "POLIOMYELITIS VACCINE (ORAL) BIVALENT TYPE 1 & 3, 2ML (20 DOSES)   ORAL SOLUTION",
    "route": "ORAL",
    "substance": "POLIO VIRUS (SABIN) TYPE 1 (WHO) ≥10 6.0 CCID50 AND POLIO VIRUS (SABIN) TYPE 3 (WHO) ≥10 5.8 CCID50"
  },
  {
    "form": "POWDER FOR CONCENTRATE FOR SOLUTION FOR INFUSION",
    "brand": "POLIVY 140 MG POWDER FOR CONCENTRATE FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "POLATUZUMAB VEDOTIN"
  },
  {
    "form": "POWDER FOR CONCENTRATE FOR SOLUTION FOR INFUSION",
    "brand": "POLIVY 30 MG POWDER FOR CONCENTRATE FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "POLATUZUMAB VEDOTIN"
  },
  {
    "form": "VAGINAL CAPSULE",
    "brand": "POLYGYNAX 35000/100000/35000 IU VAGINAL CAPSULE",
    "route": "VAGINAL",
    "substance": "NEOMYCIN SULFATE + NYSTATIN + POLYMYXIN B SULFATE"
  },
  {
    "form": "CAPSULE",
    "brand": "POMALIDOMIDE SPC 1 MG CAPSULE",
    "route": "ORAL",
    "substance": "POMALIDOMIDE"
  },
  {
    "form": "CAPSULE",
    "brand": "POMALIDOMIDE SPC 2 MG CAPSULE",
    "route": "ORAL",
    "substance": "POMALIDOMIDE"
  },
  {
    "form": "CAPSULE",
    "brand": "POMALIDOMIDE SPC 3 MG CAPSULE",
    "route": "ORAL",
    "substance": "POMALIDOMIDE"
  },
  {
    "form": "CAPSULE",
    "brand": "POMALIDOMIDE SPC 4 MG CAPSULE",
    "route": "ORAL",
    "substance": "POMALIDOMIDE"
  },
  {
    "form": "POWDER FOR SOLUTION FOR INJECTION",
    "brand": "PONIZEX 40 MG POWDER FOR SOLUTION FOR INJECTION",
    "route": "IV",
    "substance": "PANTOPRAZOLE SODIUM"
  },
  {
    "form": "TABLET",
    "brand": "PONSTAN FORTE 500 MG TABLET",
    "route": "ORAL",
    "substance": "MEFENAMIC ACID"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "PONVORY 2/3/4/5/6/7/8/9/10 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "PONESIMOD"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "PONVORY 20 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "PONESIMOD"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "POSICAINE 100 40/0.018 MG/ML SOLUTION FOR INJECTION",
    "route": "SC",
    "substance": "ARTICAINE + EPINEPHRINE"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "POSICAINE 200 40/0.009 MG/ML SOLUTION FOR INJECTION",
    "route": "SC",
    "substance": "ARTICAINE + EPINEPHRINE"
  },
  {
    "form": "CREAM",
    "brand": "POTENCORT 0.05 % CREAM",
    "route": "TOPICAL",
    "substance": "FLUTICASONE PROPIONATE"
  },
  {
    "form": "OINTMENT",
    "brand": "POWERTCORT 0.5 MG OINTMENT",
    "route": "TOPICAL",
    "substance": "CLOBETASOL PROBIONATE"
  },
  {
    "form": "POWDER FOR SOLUTION FOR INJECTION",
    "brand": "POZINEG 1 G POWDER FOR SOLUTION FOR INJECTION",
    "route": "IV",
    "substance": "CEFEPIME"
  },
  {
    "form": "CAPSULE",
    "brand": "PRADAXA 110 MG CAPSULE",
    "route": "ORAL",
    "substance": "DABIGATRAN ETEXILATE"
  },
  {
    "form": "CAPSULE",
    "brand": "PRADAXA 150 MG CAPSULE",
    "route": "ORAL",
    "substance": "DABIGATRAN ETEXILATE MESILATE"
  },
  {
    "form": "CAPSULE",
    "brand": "PRADAXA 75 MG CAPSULE",
    "route": "ORAL",
    "substance": "DABIGATRAN ETEXILATE"
  },
  {
    "form": "TABLET",
    "brand": "PRAMIPEXOLE DIHYDROCHLORIDE 0.125 MG TABLET",
    "route": "ORAL",
    "substance": "PRAMIPEXOLE DIHYDROCHLORIDE"
  },
  {
    "form": "TABLET",
    "brand": "PRAMIPEXOLE DIHYDROCHLORIDE 0.25 MG TABLET",
    "route": "ORAL",
    "substance": "PRAMIPEXOLE DIHYDROCHLORIDE"
  },
  {
    "form": "TABLET",
    "brand": "PRAMIPEXOLE DIHYDROCHLORIDE 0.5 MG TABLET",
    "route": "ORAL",
    "substance": "PRAMIPEXOLE DIHYDROCHLORIDE"
  },
  {
    "form": "TABLET",
    "brand": "PRAMIPEXOLE DIHYDROCHLORIDE 1 MG TABLET",
    "route": "ORAL",
    "substance": "PRAMIPEXOLE DIHYDROCHLORIDE"
  },
  {
    "form": "TABLET",
    "brand": "PRAMIPEXOLE DIHYDROCHLORIDE 1.5 MG TABLET",
    "route": "ORAL",
    "substance": "PRAMIPEXOLE DIHYDROCHLORIDE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "PRATIMA TRIO 10/2.5/10 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "PERINDOPRIL ARGININE + INDAPAMIDE + AMLODIPINE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "PRATIMA TRIO 10/2.5/5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "PERINDOPRIL ARGININE + INDAPAMIDE + AMLODIPINE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "PRATIMA TRIO 5/1.25/10 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "PERINDOPRIL ARGININE + INDAPAMIDE + AMLODIPINE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "PRATIMA TRIO 5/1.25/5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "PERINDOPRIL ARGININE + INDAPAMIDE + AMLODIPINE"
  },
  {
    "form": "SOLUTION FOR INJECTION/INFUSION",
    "brand": "PRAXBIND 50 MG/ML SOLUTION FOR INJECTION/INFUSION",
    "route": "IV",
    "substance": "IDARUCIZUMAB"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "PRECEDEX 100 MCG/ML SOLUTION FOR INJECTION",
    "route": "IV",
    "substance": "DEXMEDETOMIDINE HCL"
  },
  {
    "form": "EYE DROPS",
    "brand": "PRED FORTE 1 % EYE DROPS",
    "route": "OPHTHALMIC",
    "substance": "PREDNISOLONE ACETATE"
  },
  {
    "form": "SYRUP",
    "brand": "PREDO 15 MG/5ML SYRUP",
    "route": "ORAL",
    "substance": "PREDNISOLONE SODIUM PHOSPHATE"
  },
  {
    "form": "TABLET",
    "brand": "PREDO 25 MG TABLET",
    "route": "ORAL",
    "substance": "PREDNISOLONE"
  },
  {
    "form": "TABLET",
    "brand": "PREDO 5 MG TABLET",
    "route": "ORAL",
    "substance": "PREDNISOLONE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "PREFEMIN 20 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "AGNUS CASTUS DRY EXTRACT"
  },
  {
    "form": "CAPSULE",
    "brand": "PREGA 75 75 MG CAPSULE",
    "route": "ORAL",
    "substance": "PREGABALINE"
  },
  {
    "form": "CAPSULE",
    "brand": "PREGADEX 150 MG CAPSULE",
    "route": "ORAL",
    "substance": "PREGABALIN"
  },
  {
    "form": "CAPSULE",
    "brand": "PREGADEX 75 MG CAPSULE",
    "route": "ORAL",
    "substance": "PREGABALIN"
  },
  {
    "form": "CAPSULE",
    "brand": "PREGAVALEX 75 MG CAPSULE",
    "route": "ORAL",
    "substance": "PREGABALIN"
  },
  {
    "form": "POWDER FOR SOLUTION FOR INFUSION",
    "brand": "PREMAX 500/500 MG POWDER FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "IMIPENEM + CILASTATIN"
  },
  {
    "form": "TABLET",
    "brand": "PREMOSAN 10 MG TABLET",
    "route": "ORAL",
    "substance": "METOCLOPRAMIDE HCL"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "PREMOSAN 10 MG/2ML SOLUTION FOR INJECTION",
    "route": "IV/IM",
    "substance": "METOCLOPRAMIDE HCL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "PRESARTAN 100 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "LOSARTAN POTASSIUM"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "PRESARTAN 50 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "LOSARTAN POTASSIUM"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "PRESARTAN H50 50/12.5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "LOSARTAN POTASSIUM + HYDROCHLOROTHIAZIDE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "PRESHERT 160 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "VALSARTAN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "PRESHERT 80 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "VALSARTAN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "PREVAGLIP 5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "LINAGLIPTIN"
  },
  {
    "form": "SUSPENSION FOR INJECTION IN PRE-FILLED SYRINGE",
    "brand": "PREVENAR 13   SUSPENSION FOR INJECTION IN PRE-FILLED SYRINGE",
    "route": "IM",
    "substance": "PNEUMOCOCCAL POLYSACCHRIDE CONJUGATE VACCINE (13-VALENT, ADSORBED)"
  },
  {
    "form": "SUSPENSION FOR INJECTION IN PRE-FILLED SYRINGE",
    "brand": "PREVENAR 20   SUSPENSION FOR INJECTION IN PRE-FILLED SYRINGE",
    "route": "IM",
    "substance": "PNEUMOCOCCAL POLYSACCHRIDE CONJUGATE VACCINE (20-VALENT, ADSORBED)"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "PREVYMIS 240 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "LETERMOVIR"
  },
  {
    "form": "CONCENTRATE FOR SOLUTION FOR INFUSION",
    "brand": "PREVYMIS 240 MG/12ML CONCENTRATE FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "LETERMOVIR"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "PREVYMIS 480 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "LETERMOVIR"
  },
  {
    "form": "CONCENTRATE FOR SOLUTION FOR INFUSION",
    "brand": "PREVYMIS 480 MG/24ML CONCENTRATE FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "LETERMOVIR"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "PREZISTA 400 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "DARUNAVIR ETHANOLATE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "PREZISTA 600 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "DARUNAVIR ETHANOLATE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "PRIDATON 50 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ITOPRIDE HCL"
  },
  {
    "form": "CREAM",
    "brand": "PRILA 5 % W/W CREAM",
    "route": "TOPICAL",
    "substance": "LIDOCAINE + PRILOCAINE"
  },
  {
    "form": "CREAM",
    "brand": "PRILA 5 % W/W CREAM",
    "route": "TOPICAL",
    "substance": "LIDOCAINE + PRILOCAINE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "PRILIGY 30 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "DAPOXETINE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "PRILIGY 60 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "DAPOXETINE"
  },
  {
    "form": "SOFT GEL CAPSULES",
    "brand": "PRIMA D3 10000 IU SOFT GEL CAPSULES",
    "route": "ORAL",
    "substance": "COLECALCIFEROL"
  },
  {
    "form": "SOFT GELATIN CAPSULE",
    "brand": "PRIMA D3 2000 IU SOFT GELATIN CAPSULE",
    "route": "ORAL",
    "substance": "CHOLECALCIFEROL"
  },
  {
    "form": "SOFT GEL CAPSULES",
    "brand": "PRIMA D3 5000 IU SOFT GEL CAPSULES",
    "route": "ORAL",
    "substance": "COLECALCIFEROL"
  },
  {
    "form": "SOFTGEL CAPSULE",
    "brand": "PRIMA D3 50000 IU SOFTGEL CAPSULE",
    "route": "ORAL",
    "substance": "COLECALCIFEROL"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "PRIMACOR  10 MG/10ML SOLUTION FOR INJECTION",
    "route": "IV",
    "substance": "MILRINONE"
  },
  {
    "form": "SYRUP",
    "brand": "PRIMALAN 0.5 MG/ML SYRUP",
    "route": "ORAL",
    "substance": "MEQUITAZINE"
  },
  {
    "form": "TABLET",
    "brand": "PRIMALAN 10 MG TABLET",
    "route": "ORAL",
    "substance": "MEQUITAZINE"
  },
  {
    "form": "POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "brand": "PRIMOCEF 0.5 G POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "route": "IV/IM",
    "substance": "CEFOTAXIME SODIUM"
  },
  {
    "form": "POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "brand": "PRIMOCEF 1 G POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "route": "IM",
    "substance": "CEFOTAXIME SODIUM"
  },
  {
    "form": "POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "brand": "PRIMOCEF 1 G POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "route": "IV",
    "substance": "CEFOTAXIME SODIUM"
  },
  {
    "form": "TABLET",
    "brand": "PRIMOLUT N 5 MG TABLET",
    "route": "ORAL",
    "substance": "NORETHISTERONE"
  },
  {
    "form": "SOLUTION FOR INJECTION IN PRE-FILLED SYRINGE",
    "brand": "PRIMOVIST 0.25 MMOL/ML SOLUTION FOR INJECTION IN PRE-FILLED SYRINGE",
    "route": "IV",
    "substance": "GADOXETATE DISODIUM (GD-EOB-DTPA\nDISODIUM)"
  },
  {
    "form": "POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "brand": "PRIORIX    POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "route": "IM/SC",
    "substance": "LIVE ATTENUATED MEASLES (NLT 1000 CCID50/DOSE) LIVE ATTENUATED + MUMPS (NLT 1428 CCID50/DOSE) LIVE ATTENUATED + RUBELLA (NLT 1000 CCID50/DOSE) LIVE ATTENUATED"
  },
  {
    "form": "SOLUTION FOR HAEMODIALYSIS/HAEMOFILTRATION",
    "brand": "PRISMASOL 2 MMOL/L POTASSIUM 2 MMOL/L SOLUTION FOR HAEMODIALYSIS/HAEMOFILTRATION",
    "route": "IV",
    "substance": "COMPARTMENT A: CALCIUM CHLORIDE + MAGNESIUM CHLORIDE + GLUCOSE MONOHYDRATE + LACTIC ACID + COMPARTMENT B: SODIUM CHLORIDE  POTASSIUM CHLORIDE + SODIUM BICARBONATE"
  },
  {
    "form": "SOLUTION FOR HAEMODIALYSIS/HAEMOFILTRATION",
    "brand": "PRISMASOL 4 MMOL/L POTASSIUM 4 MMOL/L SOLUTION FOR HAEMODIALYSIS/HAEMOFILTRATION",
    "route": "IV",
    "substance": "COMPARTMENT A: CALCIUM CHLORIDE + MAGNESIUM CHLORIDE + GLUCOSE ANHYDROUS + LACTIC ACID + COMPARTMENT B: SODIUM CHLORIDE  POTASSIUM CHLORIDE + SODIUM BICARBONATE"
  },
  {
    "form": "EXTENDED RELEASE TABLET",
    "brand": "PRISTIQ 50 MG EXTENDED RELEASE TABLET",
    "route": "ORAL",
    "substance": "DESVENLAFAXINE"
  },
  {
    "form": "SOLUTION FOR INFUSION",
    "brand": "PRIVIGEN 100 MG/ML SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "HUMAN NORMAL IMMUNOGLOBULIN"
  },
  {
    "form": "POWDER FOR SOLUTION FOR INFUSION",
    "brand": "PRIZMA 4.5 G POWDER FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "PIPERACILLIN SODIUM + TAZOBACTAM SODIUM"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "PROCORALAN 5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "IVABRADINE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "PROCORALAN 7.5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "IVABRADINE"
  },
  {
    "form": "SUPPOSITORY",
    "brand": "PROCTO-GLYVENOL 400/40 MG SUPPOSITORY",
    "route": "RECTAL",
    "substance": "TRIBENOSIDE + LIDOCAINE HCL"
  },
  {
    "form": "CREAM",
    "brand": "PROCTO-GLYVENOL 50/20 MG/G CREAM",
    "route": "TOPICAL",
    "substance": "TRIBENOSIDE + LIDOCAINE HCL"
  },
  {
    "form": "GASTRO RESISTANT CAPSULE",
    "brand": "PROCYSBI 25 MG GASTRO RESISTANT CAPSULE",
    "route": "ORAL",
    "substance": "CYSTEAMINE  BITARTARATE"
  },
  {
    "form": "GASTRO RESISTANT CAPSULE",
    "brand": "PROCYSBI 75 MG GASTRO RESISTANT CAPSULE",
    "route": "ORAL",
    "substance": "CYSTEAMINE BITARTARATE"
  },
  {
    "form": "EFFERVESCENT TABLET",
    "brand": "PRODEIN 8/500 MG EFFERVESCENT TABLET",
    "route": "ORAL",
    "substance": "CODEINE PHOSPHATE + PARACETAMOL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "PROF 400 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "IBUPROFEN"
  },
  {
    "form": "SOLUTION FOR INFUSION",
    "brand": "PROF 400 MG/100ML SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "IBUPROFEN"
  },
  {
    "form": "SYRUP",
    "brand": "PROFILAR 1 MG/5ML SYRUP",
    "route": "ORAL",
    "substance": "KETOTIFEN"
  },
  {
    "form": "ORAL SUSPENSION",
    "brand": "PROFINAL 100 MG/5ML ORAL SUSPENSION",
    "route": "ORAL",
    "substance": "IBUPROFEN"
  },
  {
    "form": "TABLET",
    "brand": "PROFINAL 200 MG TABLET",
    "route": "ORAL",
    "substance": "IBUPROFEN"
  },
  {
    "form": "TABLET",
    "brand": "PROFINAL 400 MG TABLET",
    "route": "ORAL",
    "substance": "IBUPROFEN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "PROFINAL XP 400/65 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "IBUPROFEN + CAFFEINE"
  },
  {
    "form": "OILY SOLUTION FOR DEEP IM INJECTION",
    "brand": "PROGESING  100 MG /2ML OILY SOLUTION FOR DEEP IM INJECTION",
    "route": "IM",
    "substance": "PROGESTERONE"
  },
  {
    "form": "PESSARY",
    "brand": "PROGESTA 400 MG PESSARY",
    "route": "VAGINAL",
    "substance": "PROGESTERONE"
  },
  {
    "form": "CAPSULE",
    "brand": "PROGRAF 1 MG CAPSULE",
    "route": "ORAL",
    "substance": "TACROLIMUS"
  },
  {
    "form": "CAPSULE",
    "brand": "PROGRAF 5 MG CAPSULE",
    "route": "ORAL",
    "substance": "TACROLIMUS"
  },
  {
    "form": "SUGAR COATED TABLET",
    "brand": "PROGYLUTON 2/0.5 MG SUGAR COATED TABLET",
    "route": "ORAL",
    "substance": "ESTRADIOL VALERATE + NORGESTREL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "PROKININ 10 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "DOMPERIDONE MALEATE"
  },
  {
    "form": "TABLET",
    "brand": "PROKITAV 45 +15 MG TABLET",
    "route": "ORAL",
    "substance": "TOLVAPTAN"
  },
  {
    "form": "TABLET",
    "brand": "PROKITAV 60 + 30 MG TABLET",
    "route": "ORAL",
    "substance": "TOLVAPTAN"
  },
  {
    "form": "TABLET",
    "brand": "PROKITAV 90 +30 MG TABLET",
    "route": "ORAL",
    "substance": "TOLVAPTAN"
  },
  {
    "form": "SOLUTION FOR INJECTION IN PRE-FILLED SYRINGE",
    "brand": "PROLIA 60 MG/ML SOLUTION FOR INJECTION IN PRE-FILLED SYRINGE",
    "route": "SC",
    "substance": "DENOSUMAB"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "PROLUTEX 25 MG SOLUTION FOR INJECTION",
    "route": "IM/SC",
    "substance": "PROGESTERONE"
  },
  {
    "form": "OINTMENT",
    "brand": "PROMAX 0.05 % W/W OINTMENT",
    "route": "TOPICAL",
    "substance": "CLOBETASOL PROPIONATE"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "PROMETHAZINE HIKMA 25 MG/ML SOLUTION FOR INJECTION",
    "route": "IV/IM",
    "substance": "PROMETHAZINE HCL"
  },
  {
    "form": "SYRUP",
    "brand": "PROMETIN 5 MG/5ML SYRUP",
    "route": "ORAL",
    "substance": "PROMETHAZINE HCL"
  },
  {
    "form": "VAGINAL DELIVERY SYSTEM",
    "brand": "PROPESS VAGINAL DELIVARY SYSTEM 10 MG VAGINAL DELIVERY SYSTEM",
    "route": "VAGINAL",
    "substance": "DINOPROSTONE"
  },
  {
    "form": "EMULSION FOR INJECTION/INFUSION",
    "brand": "PROPOFOL 1% MCT/LCT FRESENIUS 1 % EMULSION FOR INJECTION/INFUSION",
    "route": "IV",
    "substance": "PROPOFOL"
  },
  {
    "form": "INJECTABLE EMULSION",
    "brand": "PROPOFOL 10 MG/ML INJECTABLE EMULSION",
    "route": "IV",
    "substance": "PROPOFOL"
  },
  {
    "form": "EMULSION FOR INJECTION/INFUSION",
    "brand": "PROPOFOL-LIPURO 1 %W/V EMULSION FOR INJECTION/INFUSION",
    "route": "IV",
    "substance": "PROPOFOL"
  },
  {
    "form": "CAPSULE",
    "brand": "PRORISE 40/1100 MG CAPSULE",
    "route": "ORAL",
    "substance": "OMEPRAZOLE + SODIUM BICARBONATE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "PROSCAR 5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "FINASTERIDE"
  },
  {
    "form": "CREAM",
    "brand": "PROSKIN 75 MG CREAM",
    "route": "TOPICAL",
    "substance": "ZINC OXIDE"
  },
  {
    "form": "SYRUP",
    "brand": "PROSPAN COUGH SYRUP 0.7 G/100ML SYRUP",
    "route": "ORAL",
    "substance": "DRIED IVY LEAF EXTRACT"
  },
  {
    "form": "ORAL DROPS",
    "brand": "PROSPAN HERBAL DROPS 20 MG/100ML ORAL DROPS",
    "route": "ORAL",
    "substance": "DRIED IVY LEAF EXTRACT ETHANOLIC"
  },
  {
    "form": "PROLONGED RELEASE FILM COATED TABLET",
    "brand": "PROSTANIC XR 0.4 MG PROLONGED RELEASE FILM COATED TABLET",
    "route": "ORAL",
    "substance": "TAMSULOSIN HCL"
  },
  {
    "form": "PROLONGED RELEASE TABLET",
    "brand": "PROSTA-TAB PR 0.4 MG PROLONGED RELEASE TABLET",
    "route": "ORAL",
    "substance": "TAMSULOSIN HCL"
  },
  {
    "form": "VAGINAL GEL",
    "brand": "PROSTIN E2 1 MG VAGINAL GEL",
    "route": "VAGINAL",
    "substance": "DINOPROSTONE"
  },
  {
    "form": "CONCENTRATE FOR SOLUTION FOR INFUSION",
    "brand": "PROSTIN E2 10 MG/ML CONCENTRATE FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "DINOPROSTONE"
  },
  {
    "form": "VAGINAL GEL",
    "brand": "PROSTIN E2 2 MG VAGINAL GEL",
    "route": "VAGINAL",
    "substance": "DINOPROSTONE"
  },
  {
    "form": "VAGINAL TABLET",
    "brand": "PROSTIN E2 3 MG VAGINAL TABLET",
    "route": "VAGINAL",
    "substance": "DINOPROSTONE"
  },
  {
    "form": "CONCENTRATE FOR SOLUTION FOR INFUSION",
    "brand": "PROSTIN VR 0.5 MG/ML CONCENTRATE FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "ALPROSTADIL"
  },
  {
    "form": "POWDER FOR SOLUTION FOR INJECTION",
    "brand": "PROTEC 1 G POWDER FOR SOLUTION FOR INJECTION",
    "route": "IV/IM",
    "substance": "CEFEPIME"
  },
  {
    "form": "POWDER FOR SOLUTION FOR INJECTION",
    "brand": "PROTEC 2 G POWDER FOR SOLUTION FOR INJECTION",
    "route": "IV",
    "substance": "CEFEPIME"
  },
  {
    "form": "POWDER FOR SOLUTION FOR INJECTION",
    "brand": "PROTEOMIB 3.5 MG POWDER FOR SOLUTION FOR INJECTION",
    "route": "IV/SC",
    "substance": "BORTEZOMIB"
  },
  {
    "form": "POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "brand": "PROTHROMPLEX TOTAL 500 IU POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "route": "IV",
    "substance": "FACTOR II, FACTOR VII, FACTOR IX, FACTOR X, PROTEIN C"
  },
  {
    "form": "ENTERIC COATED TABLET",
    "brand": "PROTON 20 MG ENTERIC COATED TABLET",
    "route": "ORAL",
    "substance": "PANTOPRAZOLE SODIUM"
  },
  {
    "form": "ENTERIC COATED TABLET",
    "brand": "PROTON 40 MG ENTERIC COATED TABLET",
    "route": "ORAL",
    "substance": "PANTOPRAZOLE SODIUM"
  },
  {
    "form": "ENTERIC COATED TABLET",
    "brand": "PROTON-40 40 MG ENTERIC COATED TABLET",
    "route": "ORAL",
    "substance": "PANTOPRAZOLE SODIUM"
  },
  {
    "form": "OINTMENT",
    "brand": "PROTOPIC 0.03 % OINTMENT",
    "route": "TOPICAL",
    "substance": "TACROLIMUS"
  },
  {
    "form": "OINTMENT",
    "brand": "PROTOPIC 0.1 % OINTMENT",
    "route": "TOPICAL",
    "substance": "TACROLIMUS"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "PROTOZOLE 500 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "TINIDAZOLE"
  },
  {
    "form": "TABLET",
    "brand": "PROVIRON 25 MG TABLET",
    "route": "ORAL",
    "substance": "MESTEROLONE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "PROXEN 250 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "NAPROXEN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "PROXEN 500 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "NAPROXEN"
  },
  {
    "form": "TABLET",
    "brand": "PRUVICT 1 1 MG TABLET",
    "route": "ORAL",
    "substance": "PRUCALOPRIDE SUCCINATE"
  },
  {
    "form": "TABLET",
    "brand": "PRUVICT 2 2 MG TABLET",
    "route": "ORAL",
    "substance": "PRUCALOPRIDE SUCCINATE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "PTU 50 50 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "PROPYLTHIOURACIL"
  },
  {
    "form": "LYOPHILIZED POWDER AND SOLVENT FOR INJECTION",
    "brand": "PUBERGEN 5000 IU LYOPHILIZED POWDER AND SOLVENT FOR INJECTION",
    "route": "IM/SC",
    "substance": "CHORIONIC GONADOTROPIN"
  },
  {
    "form": "LYOPHILIZED POWDER AND SOLVENT FOR INJECTION",
    "brand": "PUBERGEN HP 1500 IU LYOPHILIZED POWDER AND SOLVENT FOR INJECTION",
    "route": "IV",
    "substance": "CHORIONIC GONADOTROPIN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "PULECTUS 100 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ERLOTINIB"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "PULECTUS 150 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ERLOTINIB"
  },
  {
    "form": "NEBULISER SUSPENSION",
    "brand": "PULMICORT 0.25 MG/ML NEBULISER SUSPENSION",
    "route": "INHALATION",
    "substance": "BUDESONIDE"
  },
  {
    "form": "NEBULISER SUSPENSION",
    "brand": "PULMICORT 0.5 MG/ML NEBULISER SUSPENSION",
    "route": "INHALATION",
    "substance": "BUDESONIDE"
  },
  {
    "form": "INHALATION POWDER",
    "brand": "PULMICORT TURBUHALER 200 MCG INHALATION POWDER",
    "route": "INHALATION",
    "substance": "BUDESONIDE"
  },
  {
    "form": "NEBULISER SUSPENSION",
    "brand": "PULMISTAD 0.5 MG/2ML NEBULISER SUSPENSION",
    "route": "INHALATION",
    "substance": "BUDESONIDE"
  },
  {
    "form": "NEBULISER SUSPENSION",
    "brand": "PULMISTAD 1 MG/2ML NEBULISER SUSPENSION",
    "route": "INHALATION",
    "substance": "BUDESONIDE"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "PUREGON 300 IU/0.36ML SOLUTION FOR INJECTION",
    "route": "SC",
    "substance": "FOLLITROPIN BETA"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "PUREGON 600 IU/0.72ML SOLUTION FOR INJECTION",
    "route": "SC",
    "substance": "FOLLITROPIN BETA"
  },
  {
    "form": "CAPSULE",
    "brand": "PYLERA 140/125/125 MG CAPSULE",
    "route": "ORAL",
    "substance": "BISMUTH SUBCITRATE POTASSIUM + TETRACYCLINE HCL + METRONIDAZOLE"
  },
  {
    "form": "OROMUCOSAL SOLUTION",
    "brand": "PYRALVEX 50/10 MG/ML OROMUCOSAL SOLUTION",
    "route": "ORAL",
    "substance": "RHUBARB EXTRACT + SALICYLIC ACID"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "QALSODY 100 MG/15ML SOLUTION FOR INJECTION",
    "route": "INTRATHECAL",
    "substance": "TOFERSEN"
  },
  {
    "form": "HARD CAPSULE",
    "brand": "QCIN 150 MG HARD CAPSULE",
    "route": "ORAL",
    "substance": "CLINDAMYCIN HYDROCHLORIDE"
  },
  {
    "form": "HARD CAPSULE",
    "brand": "QCIN 300 MG HARD CAPSULE",
    "route": "ORAL",
    "substance": "CLINDAMYCIN HYDROCHLORIDE"
  },
  {
    "form": "EXTENDED RELEASE HARD CAPSULES",
    "brand": "QSYMIA 11.25/69 MG  EXTENDED RELEASE HARD CAPSULES",
    "route": "ORAL",
    "substance": "PHENTERMINE CONTENT + TOPIRAMATE"
  },
  {
    "form": "EXTENDED RELEASE HARD CAPSULES",
    "brand": "QSYMIA 15/92 MG  EXTENDED RELEASE HARD CAPSULES",
    "route": "ORAL",
    "substance": "PHENTERMINE CONTENT + TOPIRAMATE"
  },
  {
    "form": "EXTENDED RELEASE HARD CAPSULES",
    "brand": "QSYMIA 3.75/23  MG  EXTENDED RELEASE HARD CAPSULES",
    "route": "ORAL",
    "substance": "PHENTERMINE CONTENT + TOPIRAMATE"
  },
  {
    "form": "EXTENDED RELEASE HARD CAPSULES",
    "brand": "QSYMIA 7.5/46 MG  EXTENDED RELEASE HARD CAPSULES",
    "route": "ORAL",
    "substance": "PHENTERMINE CONTENT + TOPIRAMATE"
  },
  {
    "form": "CAPSULE",
    "brand": "QUALCOX 200 MG CAPSULE",
    "route": "ORAL",
    "substance": "CELECOXIB"
  },
  {
    "form": "PROLONGED RELEASE FILM COATED TABLET",
    "brand": "QUEL XR 300 MG PROLONGED RELEASE FILM COATED TABLET",
    "route": "ORAL",
    "substance": "QUETIAPINE FUMARATE"
  },
  {
    "form": "PROLONGED RELEASE FILM COATED TABLET",
    "brand": "QUEL XR 50 MG PROLONGED RELEASE FILM COATED TABLET",
    "route": "ORAL",
    "substance": "QUETIAPINE FUMARATE"
  },
  {
    "form": "EXTENDED RELEASE FILM COATED TABLET",
    "brand": "QUETTA XR 200 MG EXTENDED RELEASE FILM COATED TABLET",
    "route": "ORAL",
    "substance": "QUETIAPINE FUMARATE"
  },
  {
    "form": "EXTENDED RELEASE FILM COATED TABLET",
    "brand": "QUETTA XR 300 MG EXTENDED RELEASE FILM COATED TABLET",
    "route": "ORAL",
    "substance": "QUETIAPINE FUMARATE"
  },
  {
    "form": "EXTENDED RELEASE FILM COATED TABLET",
    "brand": "QUETTA XR 400 MG EXTENDED RELEASE FILM COATED TABLET",
    "route": "ORAL",
    "substance": "QUETIAPINE FUMARATE"
  },
  {
    "form": "SOLUTION FOR INFUSION",
    "brand": "QUINOX 200 MG/100ML SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "CIPROFLOXACIN"
  },
  {
    "form": "TABLET",
    "brand": "QUINOX 500 MG TABLET",
    "route": "ORAL",
    "substance": "CIPROFLOXACIN HCl"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "QUINTOR 500 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "CIPROFLOXACIN"
  },
  {
    "form": "CUTANEOUS PATCH",
    "brand": "QUTENZA 179 MG CUTANEOUS PATCH",
    "route": "TOPICAL",
    "substance": "CAPSAICIN"
  },
  {
    "form": "ENTERIC COATED TABLET",
    "brand": "RABEZOLE 20 MG ENTERIC COATED TABLET",
    "route": "ORAL",
    "substance": "RABEPRAZOLE SODIUM"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "RABISHIELD-100 100 IU/2.5ML SOLUTION FOR INJECTION",
    "route": "INFILTRATION/IM",
    "substance": "RABIES HUMAN MONOCLONAL ANTIBODY (RDNA)"
  },
  {
    "form": "POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "brand": "RABIVAX-S   POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "route": "IM/ID",
    "substance": "PURIFIED RABIES ANTIGEN (RABIES VIRUS PITMAN-MOORE STRAIN 3218- VERO ADAPTED AND GROWN ON VERO CELLS, INACTIVATED BY USING Β-PROPIOLACTONE) NLT 2.5IU/ML."
  },
  {
    "form": "ORALLY DISINTEGRATING TABLETS",
    "brand": "RAFTAR 10 10 MG ORALLY DISINTEGRATING TABLETS",
    "route": "ORAL",
    "substance": "VARDENAFIL HCL DIHYDRATE"
  },
  {
    "form": "SYRUP",
    "brand": "RAMLAC 67 G/100ML SYRUP",
    "route": "ORAL",
    "substance": "LACTULOSE"
  },
  {
    "form": "TABLET",
    "brand": "RAMOCLAV 375 MG TABLET",
    "route": "ORAL",
    "substance": "AMOXICILLIN + CLAVULANIC ACID"
  },
  {
    "form": "TABLET",
    "brand": "RAMOCLAV 625 MG TABLET",
    "route": "ORAL",
    "substance": "AMOXICILLIN + CLAVULANIC ACID"
  },
  {
    "form": "PROLONGED RELEASE TABLET",
    "brand": "RANEXA 375 MG PROLONGED RELEASE TABLET",
    "route": "ORAL",
    "substance": "RANOLAZINE"
  },
  {
    "form": "PROLONGED RELEASE TABLET",
    "brand": "RANEXA 500 MG PROLONGED RELEASE TABLET",
    "route": "ORAL",
    "substance": "RANOLAZINE"
  },
  {
    "form": "PROLONGED RELEASE TABLET",
    "brand": "RANEXA 750 MG PROLONGED RELEASE TABLET",
    "route": "ORAL",
    "substance": "RANOLAZINE"
  },
  {
    "form": "TABLET",
    "brand": "RAPAMUNE 1 MG TABLET",
    "route": "ORAL",
    "substance": "SIROLIMUS"
  },
  {
    "form": "POWDER FOR SOLUTION FOR INFUSION",
    "brand": "RAPIBLOC 300 MG POWDER FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "LANDIOLOL HYDROCHLORIDE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "RAPIDUS 50 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "DICLOFENAC POTASSIUM"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "RAXONE 150 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "IDEBENONE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "READITIC 20 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "TADALAFIL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "READITIC 5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "TADALAFIL"
  },
  {
    "form": "HARD CAPSULE",
    "brand": "REAGILA 1.5 MG HARD CAPSULE",
    "route": "ORAL",
    "substance": "CARIPRAZINE HCL"
  },
  {
    "form": "HARD CAPSULE",
    "brand": "REAGILA 3 MG HARD CAPSULE",
    "route": "ORAL",
    "substance": "CARIPRAZINE HCL"
  },
  {
    "form": "HARD CAPSULE",
    "brand": "REAGILA 4.5 MG HARD CAPSULE",
    "route": "ORAL",
    "substance": "CARIPRAZINE HCL"
  },
  {
    "form": "HARD CAPSULE",
    "brand": "REAGILA 6 MG HARD CAPSULE",
    "route": "ORAL",
    "substance": "CARIPRAZINE HCL"
  },
  {
    "form": "SOLUTION FOR INJECTION IN CARTRIDGE",
    "brand": "REBIF 44 MCG/0.5ML SOLUTION FOR INJECTION IN CARTRIDGE",
    "route": "SC",
    "substance": "INTERFERON BETA-1A"
  },
  {
    "form": "SOLUTION FOR INJECTION IN PRE-FILLED SYRINGE",
    "brand": "REBIF 44 MCG/0.5ML SOLUTION FOR INJECTION IN PRE-FILLED SYRINGE",
    "route": "SC",
    "substance": "INTERFERON BETA-1A"
  },
  {
    "form": "POWDER FOR SOLUTION FOR INFUSION",
    "brand": "RECARBRIO 500/500/250 MG POWDER FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "IMIPENEM MONOHYDRATE + CILASTATIN SODIUM + RELEBACTAM MONOHYDRATE"
  },
  {
    "form": "EMULSION FOR INJECTION/INFUSION",
    "brand": "RECOFOL EDTA 10 MG/ML EMULSION FOR INJECTION/INFUSION",
    "route": "IV",
    "substance": "PROPOFOL"
  },
  {
    "form": "SOLUTION FOR INJECTION IN PRE-FILLED SYRINGE",
    "brand": "RECORMON PFS 2000 IU/0.3ML SOLUTION FOR INJECTION IN PRE-FILLED SYRINGE",
    "route": "IV/SC",
    "substance": "EPOETIN BETA"
  },
  {
    "form": "SOLUTION FOR INJECTION IN PRE-FILLED SYRINGE",
    "brand": "RECORMON PFS 4000 IU/0.3ML SOLUTION FOR INJECTION IN PRE-FILLED SYRINGE",
    "route": "IV/SC",
    "substance": "EPOETIN BETA"
  },
  {
    "form": "OINTMENT",
    "brand": "RECTOGESIC 0.2 % W/W OINTMENT",
    "route": "TOPICAL",
    "substance": "GLYCERYL TRINITRATE"
  },
  {
    "form": "SOLUTION FOR INJECTION/INFUSION",
    "brand": "REDCYTEPLUS 100 MG/2ML SOLUTION FOR INJECTION/INFUSION",
    "route": "IV",
    "substance": "FERRIC CARBOXYMALTOSE"
  },
  {
    "form": "SOLUTION FOR INJECTION/INFUSION",
    "brand": "REDCYTEPLUS 1000 MG/20ML SOLUTION FOR INJECTION/INFUSION",
    "route": "IV",
    "substance": "FERRIC CARBOXYMALTOSE"
  },
  {
    "form": "SOLUTION FOR INJECTION/INFUSION",
    "brand": "REDCYTEPLUS 500 MG/10ML SOLUTION FOR INJECTION/INFUSION",
    "route": "IV",
    "substance": "FERRIC CARBOXYMALTOSE"
  },
  {
    "form": "SOLUTION FOR INJECTION/INFUSION",
    "brand": "REDCYTEPLUS 750 MG/15ML SOLUTION FOR INJECTION/INFUSION",
    "route": "IV",
    "substance": "FERRIC CARBOXYMALTOSE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "REDEX 10 10 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "TADALAFIL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "REDEX 20 20 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "TADALAFIL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "REDEX 5 5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "TADALAFIL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "REDORMIN FORTE 375/84 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "VALERIAN DRY HYDROCHLORIC EXTRACT + HOP STROBILE DRY EXTRACT"
  },
  {
    "form": "CAPSULE",
    "brand": "REDUCAR 10 MG CAPSULE",
    "route": "ORAL",
    "substance": "ISOTRETINOIN"
  },
  {
    "form": "CAPSULE",
    "brand": "REDUCAR 20 MG CAPSULE",
    "route": "ORAL",
    "substance": "ISOTRETINOIN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "REFETIB 250 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "GEFITINIB"
  },
  {
    "form": "POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "brand": "REFIXIA 1000 IU POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "route": "IV",
    "substance": "NONACOG BETA PEGOL"
  },
  {
    "form": "POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "brand": "REFIXIA 500 IU POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "route": "IV",
    "substance": "NONACOG BETA PEGOL"
  },
  {
    "form": "CUTANEOUS SOLUTION",
    "brand": "REGAINE 2 % CUTANEOUS SOLUTION",
    "route": "TOPICAL",
    "substance": "MINOXIDIL"
  },
  {
    "form": "CUTANEOUS SOLUTION",
    "brand": "REGAINE 5 % CUTANEOUS SOLUTION",
    "route": "TOPICAL",
    "substance": "MINOXIDIL"
  },
  {
    "form": "CUTANEOUS SOLUTION",
    "brand": "REGROW 2 % CUTANEOUS SOLUTION",
    "route": "TOPICAL",
    "substance": "MINOXIDIL"
  },
  {
    "form": "CUTANEOUS SOLUTION",
    "brand": "REGROW 5 % CUTANEOUS SOLUTION",
    "route": "TOPICAL",
    "substance": "MINOXIDIL"
  },
  {
    "form": "TABLET",
    "brand": "RELAXON FORTE 500 MG TABLET",
    "route": "ORAL",
    "substance": "CHLORZOXAZONE"
  },
  {
    "form": "INHALATION POWDER, PRE-DISPENSED",
    "brand": "RELENZA ROTADISK 5 MG INHALATION POWDER, PRE-DISPENSED",
    "route": "INHALATION",
    "substance": "ZANAMIVIR"
  },
  {
    "form": "TABLET",
    "brand": "RELEZIN 2 MG TABLET",
    "route": "ORAL",
    "substance": "TIZANIDINE HCL"
  },
  {
    "form": "TABLET",
    "brand": "RELEZIN 4 MG TABLET",
    "route": "ORAL",
    "substance": "TIZANIDINE HCL"
  },
  {
    "form": "TABLET",
    "brand": "RELICITABINE 150 MG  TABLET",
    "route": "ORAL",
    "substance": "CAPECITABINE"
  },
  {
    "form": "TABLET",
    "brand": "RELICITABINE 500 MG  TABLET",
    "route": "ORAL",
    "substance": "CAPECITABINE"
  },
  {
    "form": "CAPSULE",
    "brand": "RELIF 200 MG CAPSULE",
    "route": "ORAL",
    "substance": "CELECOXIB"
  },
  {
    "form": "TABLET",
    "brand": "RELIQUA 60 MG TABLET",
    "route": "ORAL",
    "substance": "LOXOPROFEN SODIUM"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "RELPAX 40 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ELETRIPTAN HYDROBROMIDE"
  },
  {
    "form": "INHALATION POWDER, PRE-DISPENSED",
    "brand": "RELVAR ELLIPTA 100/25 MCG INHALATION POWDER, PRE-DISPENSED",
    "route": "INHALATION",
    "substance": "FLUTICASONE FUROATE + VILANTEROL"
  },
  {
    "form": "INHALATION POWDER, PRE-DISPENSED",
    "brand": "RELVAR ELLIPTA 200/25 MCG INHALATION POWDER, PRE-DISPENSED",
    "route": "INHALATION",
    "substance": "FLUTICASONE FUROATE + VILANTEROL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "REMABIRAT 250 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ABIRATERONE ACETATE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "REMABIRAT 500 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ABIRATERONE ACETATE"
  },
  {
    "form": "TABLET",
    "brand": "REMEDOL 500 MG TABLET",
    "route": "ORAL",
    "substance": "PARACETAMOL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "REMERON 30 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "MIRTAZAPINE"
  },
  {
    "form": "ORODISPERSIBLE TABLET",
    "brand": "REMERON SOLTAB 30 MG ORODISPERSIBLE TABLET",
    "route": "ORAL",
    "substance": "MIRTAZAPINE"
  },
  {
    "form": "ENTERIC COATED TABLET",
    "brand": "REMETHAN 50 MG ENTERIC COATED TABLET",
    "route": "ORAL",
    "substance": "DICLOFENAC SODIUM"
  },
  {
    "form": "TABLET",
    "brand": "REMETHAN SR 100 MG TABLET",
    "route": "ORAL",
    "substance": "DICLOFENAC SODIUM"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "REMEVIA 100 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "SITAGLIPTIN HCL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "REMEVIA 25 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "SITAGLIPTIN HCL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "REMEVIA 50 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "SITAGLIPTIN HCL"
  },
  {
    "form": "POWDER FOR CONCENTRATE FOR SOLUTION FOR INFUSION",
    "brand": "REMICADE 100 MG POWDER FOR CONCENTRATE FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "INFLIXIMAB"
  },
  {
    "form": "POWDER FOR CONCENTRATE FOR SOLUTION FOR INJECTION/INFUSION",
    "brand": "REMIFENTANIL / NORIDEM 2 MG POWDER FOR CONCENTRATE FOR SOLUTION FOR INJECTION/INFUSION",
    "route": "IV",
    "substance": "REMIFENTANIL"
  },
  {
    "form": "POWDER FOR CONCENTRATE FOR SOLUTION FOR INJECTION/INFUSION",
    "brand": "REMIFENTANIL / NORIDEM 5 MG POWDER FOR CONCENTRATE FOR SOLUTION FOR INJECTION/INFUSION",
    "route": "IV",
    "substance": "REMIFENTANIL"
  },
  {
    "form": "POWDER FOR CONCENTRATE FOR SOLUTION FOR INJECTION/INFUSION",
    "brand": "REMIFENTANIL B. BRAUN 2 MG POWDER FOR CONCENTRATE FOR SOLUTION FOR INJECTION/INFUSION",
    "route": "IV",
    "substance": "REMIFENTANIL"
  },
  {
    "form": "POWDER FOR CONCENTRATE FOR SOLUTION FOR INJECTION/INFUSION",
    "brand": "REMIFENTANIL B. BRAUN 5 MG POWDER FOR CONCENTRATE FOR SOLUTION FOR INJECTION/INFUSION",
    "route": "IV",
    "substance": "REMIFENTANIL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "REMOTIV 500 MG  FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ST. JOHN'S WORT DRY EXTRACT"
  },
  {
    "form": "CAPSULE",
    "brand": "REMOX 500 MG CAPSULE",
    "route": "ORAL",
    "substance": "AMOXICILLIN"
  },
  {
    "form": "POWDER FOR CONCENTRATE FOR SOLUTION FOR INFUSION",
    "brand": "REMSIMA 100 MG POWDER FOR CONCENTRATE FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "INFLIXIMAB"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "REMSIMA SC 120 MG/ML SOLUTION FOR INJECTION",
    "route": "SC",
    "substance": "INFLIXIMAB"
  },
  {
    "form": "CAPSULE",
    "brand": "REMYCIN 100 MG CAPSULE",
    "route": "ORAL",
    "substance": "DOXYCYCLINE"
  },
  {
    "form": "EFFERVESCENT GRANULES",
    "brand": "RENALKA 0.72/1.76/0.89/0.63 G EFFERVESCENT GRANULES",
    "route": "ORAL",
    "substance": "ANHYDROUS CITRIC ACID + SODIUM BICARBONATE + TARTARIC ACID + ANHYDROUS SODIUM CITRATE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "RENAS 800 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "SEVELAMER CARBONATE"
  },
  {
    "form": "CAPSULE",
    "brand": "RENIS 12.5 MG CAPSULE",
    "route": "ORAL",
    "substance": "SUNITINIB MALATE"
  },
  {
    "form": "CAPSULE",
    "brand": "RENIS 25 MG CAPSULE",
    "route": "ORAL",
    "substance": "SUNITINIB MALATE"
  },
  {
    "form": "CAPSULE",
    "brand": "RENIS 50 MG CAPSULE",
    "route": "ORAL",
    "substance": "SUNITINIB MALATE"
  },
  {
    "form": "CHEWABLE TABLET",
    "brand": "RENNIE 680/80 MG CHEWABLE TABLET",
    "route": "ORAL",
    "substance": "CALCIUM CARBONATE + MAGNESIUM CARBONATE"
  },
  {
    "form": "POWDER FOR ORAL SUSPENSION",
    "brand": "RENVELA 2.4 G POWDER FOR ORAL SUSPENSION",
    "route": "ORAL",
    "substance": "SEVELAMER CARBONATE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "RENVELA 800 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "SEVELAMER CARBONATE"
  },
  {
    "form": "ENTERIC COATED TABLET",
    "brand": "REPARIL DRAGEES 20 MG ENTERIC COATED TABLET",
    "route": "ORAL",
    "substance": "ESCIN"
  },
  {
    "form": "GEL",
    "brand": "REPARIL-GEL N 5/1 % W/W GEL",
    "route": "TOPICAL",
    "substance": "DIETHYLAMINE SALICYLATE + AESCIN"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "REPATHA 140 MG/ML SOLUTION FOR INJECTION",
    "route": "SC",
    "substance": "EVOLOCUMAB"
  },
  {
    "form": "CONCENTRATE FOR SOLUTION FOR INFUSION",
    "brand": "REPLAGAL 1 MG/ML CONCENTRATE FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "AGALSIDASE ALFA"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "RESCLAR 500 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "CLARITHROMYCIN"
  },
  {
    "form": "PRESSURISED INHALATION SUSPENSION",
    "brand": "RESCUWAVE 100 MCG/ACTUATION PRESSURISED INHALATION SUSPENSION",
    "route": "INHALATION",
    "substance": "SALBUTAMOL"
  },
  {
    "form": "POWDER FOR ORAL/RECTAL SUSPENSION",
    "brand": "RESICAL 93.5 % W/W POWDER FOR ORAL/RECTAL SUSPENSION",
    "route": "ORAL/RECTAL",
    "substance": "CALCIUM POLYSTYRENE SULFONATE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "RESILIA 40 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "FEBUXOSTAT"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "RESILIA 80 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "FEBUXOSTAT"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "RESOLOR 1 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "PRUCALOPRIDE SUCCINATE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "RESOLOR 2 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "PRUCALOPRIDE SUCCINATE"
  },
  {
    "form": "OINTMENT",
    "brand": "RESOLVE NAPPY RASH 0.25/15 % W/W OINTMENT",
    "route": "TOPICAL",
    "substance": "MICONAZOLE + ZINC OXIDE"
  },
  {
    "form": "CREAM",
    "brand": "RESOLVE PLUS 1.0 2/1 % W/W CREAM",
    "route": "TOPICAL",
    "substance": "MICONAZOLE NITRATE + HYDROCORTISONE"
  },
  {
    "form": "TABLET",
    "brand": "RESPAL 4 MG TABLET",
    "route": "ORAL",
    "substance": "RISPERIDONE"
  },
  {
    "form": "PRESSURISED INHALATION, SUSPENSION",
    "brand": "RESPIRO 25/125 MCG PRESSURISED INHALATION, SUSPENSION",
    "route": "INHALATION",
    "substance": "SALMETEROL XINAFOATE+ FLUTICASONE PROPIONATE"
  },
  {
    "form": "PRESSURISED INHALATION, SUSPENSION",
    "brand": "RESPIRO 25/250 MCG PRESSURISED INHALATION, SUSPENSION",
    "route": "INHALATION",
    "substance": "SALMETEROL XINAFOATE+ FLUTICASONE PROPIONATE"
  },
  {
    "form": "TABLET",
    "brand": "RESTAMINE 10 MG TABLET",
    "route": "ORAL",
    "substance": "LORATADINE"
  },
  {
    "form": "OPHTHALMIC EMULSION",
    "brand": "RESTASIS 0.05 % OPHTHALMIC EMULSION",
    "route": "OPHTHALMIC",
    "substance": "CYCLOSPORINE"
  },
  {
    "form": "ORAL SOLUTION",
    "brand": "RETROVIR 50 MG/5ML ORAL SOLUTION",
    "route": "ORAL",
    "substance": "ZIDOVUDINE"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "REVARDIA 6 MG/2ML SOLUTION FOR INJECTION",
    "route": "IV",
    "substance": "ADENOSINE"
  },
  {
    "form": "HARD CAPSULE",
    "brand": "REVCOX 200 MG HARD CAPSULE",
    "route": "ORAL",
    "substance": "CELECOXIB"
  },
  {
    "form": "CAPSULE",
    "brand": "REVLIMID 10 MG CAPSULE",
    "route": "ORAL",
    "substance": "LENALIDOMIDE"
  },
  {
    "form": "CAPSULE",
    "brand": "REVLIMID 15 MG CAPSULE",
    "route": "ORAL",
    "substance": "LENALIDOMIDE"
  },
  {
    "form": "CAPSULE",
    "brand": "REVLIMID 25 MG CAPSULE",
    "route": "ORAL",
    "substance": "LENALIDOMIDE"
  },
  {
    "form": "CAPSULE",
    "brand": "REVLIMID 5 MG CAPSULE",
    "route": "ORAL",
    "substance": "LENALIDOMIDE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "REVOLADE 25 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ELTROMBOPAG OLAMINE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "REVOLADE 50 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ELTROMBOPAG OLAMINE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "REXOFIL 20 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "TADALAFIL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "REXOFIL 5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "TADALAFIL"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "RHESONATIV 625 IU/ML SOLUTION FOR INJECTION",
    "route": "IM",
    "substance": "HUMAN IMMUNOGLOBULIN ANTI-D RH FACTOR"
  },
  {
    "form": "GEL",
    "brand": "RHEUMARENE 1 % GEL",
    "route": "TOPICAL",
    "substance": "DICLOFENAC SODIUM"
  },
  {
    "form": "TABLET",
    "brand": "RHEUMARENE 50 MG TABLET",
    "route": "ORAL",
    "substance": "DICLOFENAC SODIUM"
  },
  {
    "form": "CREAM",
    "brand": "RHEUMASAL 10 % CREAM",
    "route": "TOPICAL",
    "substance": "DIETHYLAMINE SALICYLATE"
  },
  {
    "form": "AQUEOUS NASAL SPRAY",
    "brand": "RHINASE 0.05 % W/W AQUEOUS NASAL SPRAY",
    "route": "NASAL",
    "substance": "FLUTICASONE PROPIONATE"
  },
  {
    "form": "METERED DOSE NASAL SPRAY",
    "brand": "RHINOMAX  0.128 % METERED DOSE NASAL SPRAY",
    "route": "NASAL",
    "substance": "BUDESONIDE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "RIABAL 30 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "PRIFINIUM BROMIDE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "RIABAL COMPOUND 30/325 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "PRIFINIUM BROMIDE + PARACETAMOL"
  },
  {
    "form": "EYE DROPS",
    "brand": "RIACHOL 0.5 % EYE DROPS",
    "route": "OPHTHALMIC",
    "substance": "CHLORAMPHENICOL"
  },
  {
    "form": "EAR DROPS",
    "brand": "RIACHOL 5 % EAR DROPS",
    "route": "OTIC",
    "substance": "CHLORAMPHENICOL"
  },
  {
    "form": "GEL",
    "brand": "RIALOCAINE 2 % GEL",
    "route": "TOPICAL",
    "substance": "LIDOCAINE HCL"
  },
  {
    "form": "ORAL SUSPENSION",
    "brand": "RIANEST 100000 IU/ML ORAL SUSPENSION",
    "route": "ORAL",
    "substance": "NYSTATIN"
  },
  {
    "form": "SYRUP",
    "brand": "RIAXINE 4 MG/5ML SYRUP",
    "route": "ORAL",
    "substance": "BROMHEXINE HCL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "RIAZOLE 500 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "METRONIDAZOLE"
  },
  {
    "form": "EYE DROPS",
    "brand": "RIAZOLIN 0.1 % W/V EYE DROPS",
    "route": "OPHTHALMIC",
    "substance": "NAPHAZOLINE NITRATE"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "RICAVO 100 MG/ML SOLUTION FOR INJECTION",
    "route": "IV",
    "substance": "SUGAMMADEX SODIUM"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "RIDON 1 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "RISPERIDONE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "RIDON 2 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "RISPERIDONE"
  },
  {
    "form": "HARD CAPSULE",
    "brand": "RIFADIN 300 MG HARD CAPSULE",
    "route": "ORAL",
    "substance": "RIFAMPICIN"
  },
  {
    "form": "CAPSULE",
    "brand": "RIGORIXA 200 MG CAPSULE",
    "route": "ORAL",
    "substance": "CELECOXIB"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "RILUTEK  50 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "RILUZOLE"
  },
  {
    "form": "SYRUP",
    "brand": "RINA 0.5 MG/ML SYRUP",
    "route": "ORAL",
    "substance": "DESLORATADINE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "RINA 5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "DESLORATADINE"
  },
  {
    "form": "SOLUTION FOR INFUSION",
    "brand": "RINGER LACTATE IV INFUSION 6/0.27/0.40/3.2 G/L SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "SODIUM CHLORIDE + CALCIUM CHLORIDE DIHYDRATE + POTASSIUM CHLORIDE + SODIUM LACTATE"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "RINGER’S SOLUTION FOR INJECTION USP   SOLUTION FOR INJECTION",
    "route": "IV",
    "substance": "SODIUM CHLORIDE BP + POTASSIUM CHLORIDE BP + CALCIUM CHLORIDE DI-HYDRATE BP"
  },
  {
    "form": "SOLUTION FOR INFUSION",
    "brand": "RINGER'S INJECTION 0.860/0.030/0.033 G/100ML SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "SODIUM CHLORIDE + POTASSIUM CHLORIDE + CALCIUM CHLORIDE"
  },
  {
    "form": "SOLUTION FOR INFUSION",
    "brand": "RINGER'S INJECTION 8.6/0.33/0.3 G/L SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "SODIUM CHLORIDE + CALCIUM CHLORIDE DIHYDRATE + POTASSIUM CHLORIDE"
  },
  {
    "form": "SOLUTION FOR INFUSION",
    "brand": "RINGERS LACT. SOLU. FOR IV INF. IN VIAFLEX 6/0.27/0.40/3.22 G/L SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "SODIUM CHLORIDE + CALCIUM CHLORIDE DIHYDRATE + POTASSIUM CHLORIDE + SODIUM LACTATE"
  },
  {
    "form": "IRRIGATION SOLUTION BP",
    "brand": "RINSCAP NS  0.9 % W/V  IRRIGATION SOLUTION BP",
    "route": "TOPICAL",
    "substance": "SODIUM CHLORIDE"
  },
  {
    "form": "IRRIGATION SOLUTION BP",
    "brand": "RINSCAP W    IRRIGATION SOLUTION BP",
    "route": "TOPICAL",
    "substance": "STERILE WATER FOR IRRIGATION"
  },
  {
    "form": "PROLONGED RELEASE TABLET",
    "brand": "RINVOQ 15 MG PROLONGED RELEASE TABLET",
    "route": "ORAL",
    "substance": "UPADACITINIB"
  },
  {
    "form": "PROLONGED RELEASE TABLET",
    "brand": "RINVOQ 30 MG PROLONGED RELEASE TABLET",
    "route": "ORAL",
    "substance": "UPADACITINIB"
  },
  {
    "form": "PROLONGED RELEASE TABLET",
    "brand": "RINVOQ 45 MG PROLONGED RELEASE TABLET",
    "route": "ORAL",
    "substance": "UPADACITINIB"
  },
  {
    "form": "TABLET",
    "brand": "RIROXATOR 10 10 MG TABLET",
    "route": "ORAL",
    "substance": "RIVAROXABAN"
  },
  {
    "form": "TABLET",
    "brand": "RIROXATOR 15 15 MG TABLET",
    "route": "ORAL",
    "substance": "RIVAROXABAN"
  },
  {
    "form": "TABLET",
    "brand": "RIROXATOR 20 20 MG TABLET",
    "route": "ORAL",
    "substance": "RIVAROXABAN"
  },
  {
    "form": "ORAL SOLUTION",
    "brand": "RISDONE 1 MG/ML ORAL SOLUTION",
    "route": "ORAL",
    "substance": "RISPERIDONE"
  },
  {
    "form": "CAPSULE",
    "brand": "RISEK 10 MG CAPSULE",
    "route": "ORAL",
    "substance": "OMEPRAZOLE"
  },
  {
    "form": "CAPSULE",
    "brand": "RISEK 20 MG CAPSULE",
    "route": "ORAL",
    "substance": "OMEPRAZOLE"
  },
  {
    "form": "CAPSULE",
    "brand": "RISEK 40 MG CAPSULE",
    "route": "ORAL",
    "substance": "OMEPRAZOLE"
  },
  {
    "form": "POWDER FOR SOLUTION FOR INFUSION",
    "brand": "RISEK 40 MG POWDER FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "OMEPRAZOLE"
  },
  {
    "form": "ORAL SOLUTION",
    "brand": "RISPERDAL 1 MG/ML ORAL SOLUTION",
    "route": "ORAL",
    "substance": "RISPERIDONE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "RISPERDAL 2 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "RISPERIDONE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "RISPERDAL 3 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "RISPERIDONE"
  },
  {
    "form": "POWDER AND SOLVENT FOR PROLONGED RELEASE SUSPENSION FOR INJECTION",
    "brand": "RISPERDAL CONSTA 25 MG POWDER AND SOLVENT FOR PROLONGED RELEASE SUSPENSION FOR INJECTION",
    "route": "IM",
    "substance": "RISPERIDONE"
  },
  {
    "form": "POWDER AND SOLVENT FOR PROLONGED RELEASE SUSPENSION FOR INJECTION",
    "brand": "RISPERDAL CONSTA 37.5 MG POWDER AND SOLVENT FOR PROLONGED RELEASE SUSPENSION FOR INJECTION",
    "route": "IM",
    "substance": "RISPERIDONE"
  },
  {
    "form": "POWDER AND SOLVENT FOR PROLONGED RELEASE SUSPENSION FOR INJECTION",
    "brand": "RISPERDAL CONSTA 50 MG POWDER AND SOLVENT FOR PROLONGED RELEASE SUSPENSION FOR INJECTION",
    "route": "IM",
    "substance": "RISPERIDONE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "RISPONS 1 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "RISPERIDONE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "RISPONS 2 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "RISPERIDONE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "RISPONS 4 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "RISPERIDONE"
  },
  {
    "form": "TABLET",
    "brand": "RITALIN 10 MG TABLET",
    "route": "ORAL",
    "substance": "METHYLPHENIDATE HCL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "RIVANEX 10 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "RIVAROXABAN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "RIVANEX 15 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "RIVAROXABAN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "RIVANEX 20 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "RIVAROXABAN"
  },
  {
    "form": "FILM-COATED TABLET",
    "brand": "RIVAROXABAN SPC 10 MG FILM-COATED TABLET",
    "route": "ORAL",
    "substance": "RIVAROXABAN"
  },
  {
    "form": "FILM-COATED TABLET",
    "brand": "RIVAROXABAN SPC 15 MG FILM-COATED TABLET",
    "route": "ORAL",
    "substance": "RIVAROXABAN"
  },
  {
    "form": "FILM-COATED TABLET",
    "brand": "RIVAROXABAN SPC 20 MG FILM-COATED TABLET",
    "route": "ORAL",
    "substance": "RIVAROXABAN"
  },
  {
    "form": "FILM-COATED TABLET",
    "brand": "RIXAF 10 MG  FILM-COATED TABLET",
    "route": "ORAL",
    "substance": "RIVAROXABAN"
  },
  {
    "form": "FILM-COATED TABLET",
    "brand": "RIXAF 15 MG  FILM-COATED TABLET",
    "route": "ORAL",
    "substance": "RIVAROXABAN"
  },
  {
    "form": "FILM-COATED TABLET",
    "brand": "RIXAF 20 MG  FILM-COATED TABLET",
    "route": "ORAL",
    "substance": "RIVAROXABAN"
  },
  {
    "form": "CONCENTRATE FOR SOLUTION FOR INFUSION",
    "brand": "RIXATHON 100 MG/10ML CONCENTRATE FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "RITUXIMAB"
  },
  {
    "form": "CONCENTRATE FOR SOLUTION FOR INFUSION",
    "brand": "RIXATHON 500 MG/50ML CONCENTRATE FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "RITUXIMAB"
  },
  {
    "form": "SYRUP",
    "brand": "RIZINO 5 MG/5ML SYRUP",
    "route": "ORAL",
    "substance": "CETIRIZINE DIHYDROCHLORIDE"
  },
  {
    "form": "CAPSULE",
    "brand": "ROACCUTANE 10 MG CAPSULE",
    "route": "ORAL",
    "substance": "ISOTRETINOIN"
  },
  {
    "form": "CAPSULE",
    "brand": "ROACCUTANE 20 MG CAPSULE",
    "route": "ORAL",
    "substance": "ISOTRETINOIN"
  },
  {
    "form": "SOLUTION FOR INFUSION",
    "brand": "ROBUR 500 MG/100ML SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "LEVOFLOXACIN"
  },
  {
    "form": "CAPSULE",
    "brand": "ROCALTROL 0.25 MCG CAPSULE",
    "route": "ORAL",
    "substance": "CALCITRIOL"
  },
  {
    "form": "CAPSULE",
    "brand": "ROCALTROL 0.5 MCG CAPSULE",
    "route": "ORAL",
    "substance": "CALCITRIOL"
  },
  {
    "form": "POWDER AND SOLUTION FOR INJECTION",
    "brand": "ROCEPHIN 1 G POWDER AND SOLUTION FOR INJECTION",
    "route": "IM",
    "substance": "CEFTRIAXONE SODIUM"
  },
  {
    "form": "POWDER AND SOLUTION FOR INJECTION",
    "brand": "ROCEPHIN 1 G POWDER AND SOLUTION FOR INJECTION",
    "route": "IV",
    "substance": "CEFTRIAXONE SODIUM"
  },
  {
    "form": "GEL",
    "brand": "ROFENAC 1 % GEL",
    "route": "TOPICAL",
    "substance": "DICLOFENAC SODIUM"
  },
  {
    "form": "SUPPOSITORY",
    "brand": "ROFENAC 12.5 MG SUPPOSITORY",
    "route": "RECTAL",
    "substance": "DICLOFENAC SODIUM"
  },
  {
    "form": "ENTERIC COATED TABLET",
    "brand": "ROFENAC 50 MG ENTERIC COATED TABLET",
    "route": "ORAL",
    "substance": "DICLOFENAC SODIUM"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "ROFENAC 75 MG/3ML SOLUTION FOR INJECTION",
    "route": "IM",
    "substance": "DICLOFENAC SODIUM"
  },
  {
    "form": "SUSTAINED RELEASE TABLET",
    "brand": "ROFENAC SR 100 MG SUSTAINED RELEASE TABLET",
    "route": "ORAL",
    "substance": "DICLOFENAC SODIUM"
  },
  {
    "form": "DISPERSIBLE TABLET",
    "brand": "ROFENAC-D 50 MG DISPERSIBLE TABLET",
    "route": "ORAL",
    "substance": "DICLOFENAC SODIUM"
  },
  {
    "form": "OINTMENT",
    "brand": "ROLIP 50/0.5 MCG/MG OINTMENT",
    "route": "TOPICAL",
    "substance": "CALCIPOTRIOL MONOHYDRATE + BETAMETHASONE DIPROPIONATE"
  },
  {
    "form": "HARD CAPSULE",
    "brand": "ROLITAC 0.5 MG HARD CAPSULE",
    "route": "ORAL",
    "substance": "TACROLIMUS"
  },
  {
    "form": "HARD CAPSULE",
    "brand": "ROLITAC 1 MG HARD CAPSULE",
    "route": "ORAL",
    "substance": "TACROLIMUS"
  },
  {
    "form": "HARD CAPSULE",
    "brand": "ROLITAC 5 MG HARD CAPSULE",
    "route": "ORAL",
    "substance": "TACROLIMUS"
  },
  {
    "form": "POWDER",
    "brand": "ROMACIN 99.934 % W/W POWDER",
    "route": "ORAL/RECTAL",
    "substance": "CALCIUM POLYSTYRENE SULFONATE"
  },
  {
    "form": "POWDER FOR SOLUTION FOR INJECTION",
    "brand": "RONEM 1000 MG POWDER FOR SOLUTION FOR INJECTION",
    "route": "IV",
    "substance": "MEROPENEM TRIHYDRATE"
  },
  {
    "form": "POWDER FOR SOLUTION FOR INJECTION",
    "brand": "RONEM 500 MG POWDER FOR SOLUTION FOR INJECTION",
    "route": "IV",
    "substance": "MEROPENEM TRIHYDRATE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "RONEZA 10/10 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ROSUVASTATIN CALCIUM + EZETIMIBE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "RONEZA 20/10 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ROSUVASTATIN CALCIUM + EZETIMIBE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "RONEZA 40/10 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ROSUVASTATIN CALCIUM + EZETIMIBE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "RONEZA 5/10 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ROSUVASTATIN CALCIUM + EZETIMIBE"
  },
  {
    "form": "SOLUTION FOR INJECTION/INFUSION",
    "brand": "RONMOR 50 MG/5ML SOLUTION FOR INJECTION/INFUSION",
    "route": "IV",
    "substance": "ROCURONIUM BROMIDE"
  },
  {
    "form": "POWDER FOR SOLUTION FOR INJECTION/INFUSION",
    "brand": "ROPENEM 1 G POWDER FOR SOLUTION FOR INJECTION/INFUSION",
    "route": "IV",
    "substance": "MEROPENEM TRIHYDRATE"
  },
  {
    "form": "POWDER FOR SOLUTION FOR INJECTION/INFUSION",
    "brand": "ROPENEM 500 MG POWDER FOR SOLUTION FOR INJECTION/INFUSION",
    "route": "IV",
    "substance": "MEROPENEM TRIHYDRATE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "ROSA 10 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ROSUVASTATIN CALCIUM"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "ROSA 20 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ROSUVASTATIN CALCIUM"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "ROSALUS 10 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ROSUVASTATIN CALCIUM"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "ROSALUS 20 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ROSUVASTATIN CALCIUM"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "ROSALUS 5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ROSUVASTATIN CALCIUM"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "ROSATIN 10 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ROSUVASTATIN CALCIUM"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "ROSATIN 20 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ROSUVASTATIN CALCIUM"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "ROSUSTAD 10 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ROSUVASTATIN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "ROSUSTAD 20 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ROSUVASTATIN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "ROSUSTAD 5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ROSUVASTATIN"
  },
  {
    "form": "TABLET",
    "brand": "ROSUVAS 10 MG TABLET",
    "route": "ORAL",
    "substance": "ROSUVASTATIN CALCIUM"
  },
  {
    "form": "TABLET",
    "brand": "ROSUVAS 20 MG TABLET",
    "route": "ORAL",
    "substance": "ROSUVASTATIN CALCIUM"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "ROSUVASTATIN -DRLA  10 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ROSUVASTATIN CALCIUM"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "ROSUVASTATIN -DRLA  20 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ROSUVASTATIN CALCIUM"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "ROSUVASTATIN -DRLA  5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ROSUVASTATIN CALCIUM"
  },
  {
    "form": "TABLET",
    "brand": "ROSUWIN 10 MG TABLET",
    "route": "ORAL",
    "substance": "ROSUVASTATIN CALCIUM"
  },
  {
    "form": "TABLET",
    "brand": "ROSUWIN 20 MG TABLET",
    "route": "ORAL",
    "substance": "ROSUVASTATIN CALCIUM"
  },
  {
    "form": "TABLET",
    "brand": "ROSUWIN 40 MG TABLET",
    "route": "ORAL",
    "substance": "ROSUVASTATIN CALCIUM"
  },
  {
    "form": "TABLET",
    "brand": "ROSUWIN 5 MG TABLET",
    "route": "ORAL",
    "substance": "ROSUVASTATIN CALCIUM"
  },
  {
    "form": "ORAL SUSPENSION",
    "brand": "ROTARIX   ORAL SUSPENSION",
    "route": "ORAL",
    "substance": "HUMAN ROTAVIRUS, LIVE ATTENUATED RIX4414 STRAIN NLT 10^6.0 CCID50/1.5ML"
  },
  {
    "form": "ORAL SOLUTION",
    "brand": "ROTASIIL   ORAL SOLUTION",
    "route": "ORAL",
    "substance": "LIVE ATTENUATED BOVINE-HUMAN ROTAVIRUS REASSORTANT\n[G1, G2, G3, G4 AND G9] 10^5.6 FFU/SEROTYPE PER DOSE OF 2.5ML."
  },
  {
    "form": "POWDER FOR ORAL SOLUTION",
    "brand": "ROTASIIL   POWDER FOR ORAL SOLUTION",
    "route": "ORAL",
    "substance": "LIVE ATTENUATED BOVINE-HUMAN ROTAVIRUS REASSORTANT\n[G1, G2, G3, G4 AND G9] 10^5.6 FFU/SEROTYPE PER DOSE OF 2.5ML."
  },
  {
    "form": "ORAL LIQUID",
    "brand": "ROTASIIL LIQUID    ORAL LIQUID",
    "route": "ORAL",
    "substance": "LIVE ATTENUATED BOVINE-HUMAN ROTAVIRUS\nREASSORTANT G1, G2, G3, G4 AND G9≥10^5.6 FFU / SEROTYPE."
  },
  {
    "form": "ORAL SOLUTION",
    "brand": "ROTATEQ   ORAL SOLUTION",
    "route": "ORAL",
    "substance": "HUMAN - BOVINE ROTAVIRUS REASSORTANTS LIVE TYPE G1 - NLT 2.2 X 106 IU + HUMAN - BOVINE ROTAVIRUS REASSORTANTS LIVE TYPE G2 - NLT 2.8 X 106 IU + HUMAN - BOVINE ROTAVIRUS REASSORTANTS LIVE TYPE G3 - NLT 2.2 X 106 IU + HUMAN - BOVINE ROTAVIRUS REASSORTANTS LIVE TYPE G4 - NLT 2.0 X 106 IU + HUMAN - BOVINE ROTAVIRUS REASSORTANTS LIVE TYPE P1A[8] - NLT 2.3 X 106 IU"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "ROVA 20 20 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ROSUVASTATIN CALCIUM"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "ROVA 40 40 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ROSUVASTATIN CALCIUM"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "ROVAST 10 10 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ROSUVASTATIN CALCIUM"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "ROVAST 20 20 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ROSUVASTATIN CALCIUM"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "ROVAST 40 40 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ROSUVASTATIN CALCIUM"
  },
  {
    "form": "CAPSULE",
    "brand": "ROWACHOL   CAPSULE",
    "route": "ORAL",
    "substance": "MENTHOL 32MG + MENTHONE 6MG + ALPHA PINENE 13.6MG + BETA PINENE 3.4MG + BORNEOL 5MG + CINEOLE 2MG + CAMPHENE 5MG"
  },
  {
    "form": "CUTANEOUS POWDER",
    "brand": "ROWAROLAN POWDER 90 % CUTANEOUS POWDER",
    "route": "TOPICAL",
    "substance": "CALCIUM CARBONATE"
  },
  {
    "form": "CREAM",
    "brand": "ROWATANAL 8/5/2/1 G CREAM",
    "route": "TOPICAL",
    "substance": "ZINC OXIDE + CALCIUM CARBONATE + BISMUTH SUBGALLATE + MENTHOL"
  },
  {
    "form": "CAPSULE",
    "brand": "ROWATINEX   CAPSULE",
    "route": "ORAL",
    "substance": "ALPHA PINENE 24.8MG + BETA PINENE 6.2MG + CAMPHENE 15MG + CINEOLE 3MG + FENCHONE 4MG + BORNEOL 10MG + ANETHOL 4MG"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "ROXI 8 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "LORNOXICAM"
  },
  {
    "form": "TABLET",
    "brand": "ROXONIN 60 MG TABLET",
    "route": "ORAL",
    "substance": "LOXOPROFEN"
  },
  {
    "form": "CUTANEOUS PATCH",
    "brand": "ROXONIN TAPE 100 MG CUTANEOUS PATCH",
    "route": "TOPICAL",
    "substance": "LOXOPROFEN SODIUM HYDRATE"
  },
  {
    "form": "CUTANEOUS PATCH",
    "brand": "ROXONIN TAPE 50 MG CUTANEOUS PATCH",
    "route": "TOPICAL",
    "substance": "LOXOPROFEN SODIUM HYDRATE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "ROZAVI 10 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ROSUVASTATIN CALCIUM"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "ROZAVI 20 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ROSUVASTATIN CALCIUM"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "ROZITTA 10 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ROSUVASTATIN CALCIUM"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "ROZITTA 20 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ROSUVASTATIN CALCIUM"
  },
  {
    "form": "HARD CAPSULE",
    "brand": "ROZLYTREK 100 MG HARD CAPSULE",
    "route": "ORAL",
    "substance": "ENTRECTINIB"
  },
  {
    "form": "HARD CAPSULE",
    "brand": "ROZLYTREK 200 MG HARD CAPSULE",
    "route": "ORAL",
    "substance": "ENTRECTINIB"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "ROZTOR  10 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ROSUVASTATIN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "ROZTOR  20 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ROSUVASTATIN"
  },
  {
    "form": "SOFTGEL CAPSULE",
    "brand": "RUATINE 20 MG SOFTGEL CAPSULE",
    "route": "ORAL",
    "substance": "ISOTRETINOIN"
  },
  {
    "form": "GEL",
    "brand": "RUMAFEN 1 % W/W GEL",
    "route": "TOPICAL",
    "substance": "DICLOFENAC DIETHYLAMINE"
  },
  {
    "form": "ENTERIC COATED TABLET",
    "brand": "RUMAFEN 50 MG ENTERIC COATED TABLET",
    "route": "ORAL",
    "substance": "DICLOFENAC SODIUM"
  },
  {
    "form": "ORAL SOLUTION",
    "brand": "RUPAFIN 1 MG/ML ORAL SOLUTION",
    "route": "ORAL",
    "substance": "RUPATADINE FUMARATE"
  },
  {
    "form": "TABLET",
    "brand": "RUPAFIN 10 MG TABLET",
    "route": "ORAL",
    "substance": "RUPATADINE FUMARATE"
  },
  {
    "form": "FILM-COATED TABLET",
    "brand": "RUSET 10/10 MG FILM-COATED TABLET",
    "route": "ORAL",
    "substance": "ROSUVASTATIN CALCIUM + EZETIMIBE"
  },
  {
    "form": "FILM-COATED TABLET",
    "brand": "RUSET 20/10 MG FILM-COATED TABLET",
    "route": "ORAL",
    "substance": "ROSUVASTATIN CALCIUM + EZETIMIBE"
  },
  {
    "form": "FILM-COATED TABLET",
    "brand": "RUSET 40/10 MG FILM-COATED TABLET",
    "route": "ORAL",
    "substance": "ROSUVASTATIN CALCIUM + EZETIMIBE"
  },
  {
    "form": "FILM-COATED TABLET",
    "brand": "RUSET 5/10 MG FILM-COATED TABLET",
    "route": "ORAL",
    "substance": "ROSUVASTATIN CALCIUM + EZETIMIBE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "RUXID 150 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ROXITHROMYCIN"
  },
  {
    "form": "CONCENTRATE FOR SOLUTION FOR INFUSION",
    "brand": "RUXIENCE 100 MG/10ML CONCENTRATE FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "RITUXIMAB"
  },
  {
    "form": "CONCENTRATE FOR SOLUTION FOR INFUSION",
    "brand": "RUXIENCE 500 MG/50ML CONCENTRATE FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "RITUXIMAB"
  },
  {
    "form": "METERED DOSE NASAL SPRAY",
    "brand": "RYALTRIS NASAL SPRAY 600/25 MCG METERED DOSE NASAL SPRAY",
    "route": "NASAL",
    "substance": "OLOPATADINE HYDROCHLORIDE+ MOMETASONE FUROATE MONOHYDRATE"
  },
  {
    "form": "TABLET",
    "brand": "RYBELSUS 14 MG TABLET",
    "route": "ORAL",
    "substance": "SEMAGLUTIDE"
  },
  {
    "form": "TABLET",
    "brand": "RYBELSUS 3 MG TABLET",
    "route": "ORAL",
    "substance": "SEMAGLUTIDE"
  },
  {
    "form": "TABLET",
    "brand": "RYBELSUS 7 MG TABLET",
    "route": "ORAL",
    "substance": "SEMAGLUTIDE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "RYBOX 120 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ETORICOXIB"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "RYBOX 60 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ETORICOXIB"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "RYBOX 90 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ETORICOXIB"
  },
  {
    "form": "CONCENTRATE FOR SOLUTION FOR INFUSION",
    "brand": "RYBREVANT 350 MG/7ML CONCENTRATE FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "AMIVANTAMAB"
  },
  {
    "form": "CAPSULE",
    "brand": "RYDAPT 25 MG CAPSULE",
    "route": "ORAL",
    "substance": "MIDOSTAURIN"
  },
  {
    "form": "POWDER AND SOLVENT FOR PROLONGED RELEASE SUSPENSION FOR INJECTION",
    "brand": "RYXIDAL 25 MG POWDER AND SOLVENT FOR PROLONGED RELEASE SUSPENSION FOR INJECTION",
    "route": "IM",
    "substance": "RISPERIDONE"
  },
  {
    "form": "POWDER AND SOLVENT FOR PROLONGED RELEASE SUSPENSION FOR INJECTION",
    "brand": "RYXIDAL 37.5 MG POWDER AND SOLVENT FOR PROLONGED RELEASE SUSPENSION FOR INJECTION",
    "route": "IM",
    "substance": "RISPERIDONE"
  },
  {
    "form": "POWDER AND SOLVENT FOR PROLONGED RELEASE SUSPENSION FOR INJECTION",
    "brand": "RYXIDAL 50 MG POWDER AND SOLVENT FOR PROLONGED RELEASE SUSPENSION FOR INJECTION",
    "route": "IM",
    "substance": "RISPERIDONE"
  },
  {
    "form": "SOLUTION FOR INJECTION IN PRE-FILLED PEN",
    "brand": "RYZODEG FLEXTOUCH 100 U/ML SOLUTION FOR INJECTION IN PRE-FILLED PEN",
    "route": "SC",
    "substance": "INSULIN DEGLUDEC + INSULIN ASPART"
  },
  {
    "form": "SOLUTION FOR INJECTION IN CARTRIDGE",
    "brand": "RYZODEG PENFILL 100 U/ML SOLUTION FOR INJECTION IN CARTRIDGE",
    "route": "SC",
    "substance": "INSULIN DEGLUDEC + INSULIN ASPART"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "SABRIL 500 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "VIGABATRIN"
  },
  {
    "form": "POWDER FOR CONCENTRATE FOR SOLUTION FOR INFUSION",
    "brand": "SAFDOLA 100 MG POWDER FOR CONCENTRATE FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "ANIDULAFUNGIN"
  },
  {
    "form": "ORAL SUSPENSION",
    "brand": "SAFE 125 MG/5 ML ORAL SUSPENSION",
    "route": "ORAL SUSPENSION",
    "substance": "CEFDINIR"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "SAIZEN SOLUTION FOR INJECTION 12 MG SOLUTION FOR INJECTION",
    "route": "SC",
    "substance": "SOMATROPIN"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "SAIZEN SOLUTION FOR INJECTION 20 MG SOLUTION FOR INJECTION",
    "route": "SC",
    "substance": "SOMATROPIN"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "SAIZEN SOLUTION FOR INJECTION 6 MG SOLUTION FOR INJECTION",
    "route": "SC",
    "substance": "SOMATROPIN"
  },
  {
    "form": "GASTRO RESISTANT TABLET",
    "brand": "SALAZOPYRIN EN 500 MG GASTRO RESISTANT TABLET",
    "route": "ORAL",
    "substance": "SULPHASALAZINE"
  },
  {
    "form": "GASTRO RESISTANT TABLET",
    "brand": "SALCROZINE 500 MG GASTRO RESISTANT TABLET",
    "route": "ORAL",
    "substance": "MESALAZINE"
  },
  {
    "form": "OINTMENT",
    "brand": "SALIBET 0.5/30 MG/G OINTMENT",
    "route": "TOPICAL",
    "substance": "BETAMETHASONE DIPROPIONATE + SALICYLIC ACID"
  },
  {
    "form": "ORAL DROPS",
    "brand": "SALINAL 41.2 MG/ML ORAL DROPS",
    "route": "ORAL",
    "substance": "SIMETHICONE"
  },
  {
    "form": "CHEWABLE TABLET",
    "brand": "SALINAL 42 MG CHEWABLE TABLET",
    "route": "ORAL",
    "substance": "SIMETHICONE"
  },
  {
    "form": "ENTERIC COATED TABLET",
    "brand": "SALISAL 100 MG ENTERIC COATED TABLET",
    "route": "ORAL",
    "substance": "ACETYLSALICYLIC ACID"
  },
  {
    "form": "TABLET",
    "brand": "SALITAV 15 MG TABLET",
    "route": "ORAL",
    "substance": "TOLVAPTAN"
  },
  {
    "form": "TABLET",
    "brand": "SALITAV 30 MG TABLET",
    "route": "ORAL",
    "substance": "TOLVAPTAN"
  },
  {
    "form": "SOLUTION FOR IV INJECTION/INFUSION",
    "brand": "SALOCAN 2 MG/ML SOLUTION FOR IV INJECTION/INFUSION",
    "route": "IV",
    "substance": "CISATRACURIUM"
  },
  {
    "form": "MODIFIED RELEASE CAPSULE",
    "brand": "SALOSIN 0.4 MG MODIFIED RELEASE CAPSULE",
    "route": "ORAL",
    "substance": "TAMSULOSIN HCL"
  },
  {
    "form": "PRESSURISED METERED DOSE AEROSOL INHALER",
    "brand": "SALRES 100 MCG PRESSURISED METERED DOSE AEROSOL INHALER",
    "route": "INHALATION",
    "substance": "SALBUTAMOL SULFATE"
  },
  {
    "form": "POWDER FOR SOLUTION FOR INJECTION",
    "brand": "SAMIXON 1000 MG POWDER FOR SOLUTION FOR INJECTION",
    "route": "IM",
    "substance": "CEFTRIAXONE SODIUM"
  },
  {
    "form": "POWDER FOR SOLUTION FOR INJECTION",
    "brand": "SAMIXON 1000 MG POWDER FOR SOLUTION FOR INJECTION",
    "route": "IV",
    "substance": "CEFTRIAXONE SODIUM"
  },
  {
    "form": "POWDER FOR SOLUTION FOR INJECTION",
    "brand": "SAMIXON 500 MG POWDER FOR SOLUTION FOR INJECTION",
    "route": "IM",
    "substance": "CEFTRIAXONE SODIUM"
  },
  {
    "form": "POWDER FOR SOLUTION FOR INJECTION",
    "brand": "SAMIXON 500 MG POWDER FOR SOLUTION FOR INJECTION",
    "route": "IV",
    "substance": "CEFTRIAXONE SODIUM"
  },
  {
    "form": "TRANSDERMAL PATCH",
    "brand": "SANCUSO 3.1 MG TRANSDERMAL PATCH",
    "route": "TOPICAL",
    "substance": "GRANISETRON"
  },
  {
    "form": "CAPSULE",
    "brand": "SANDIMMUN NEORAL 100 MG CAPSULE",
    "route": "ORAL",
    "substance": "CICLOSPORIN"
  },
  {
    "form": "ORAL SOLUTION",
    "brand": "SANDIMMUN NEORAL 100 MG/ML ORAL SOLUTION",
    "route": "ORAL",
    "substance": "CICLOSPORIN"
  },
  {
    "form": "CAPSULE",
    "brand": "SANDIMMUN NEORAL 25 MG CAPSULE",
    "route": "ORAL",
    "substance": "CICLOSPORIN"
  },
  {
    "form": "CAPSULE",
    "brand": "SANDIMMUN NEORAL 50 MG CAPSULE",
    "route": "ORAL",
    "substance": "CICLOSPORIN"
  },
  {
    "form": "SOLUTION FOR INJECTION/INFUSION",
    "brand": "SANDOSTATIN 0.1 MG/ML SOLUTION FOR INJECTION/INFUSION",
    "route": "IV/SC",
    "substance": "OCTREOTIDE"
  },
  {
    "form": "POWDER AND SOLVENT FOR SUSPENSION FOR INJECTION",
    "brand": "SANDOSTATIN LAR 20 MG POWDER AND SOLVENT FOR SUSPENSION FOR INJECTION",
    "route": "IM",
    "substance": "OCTREOTIDE ACETATE"
  },
  {
    "form": "FILM-COATED TABLET",
    "brand": "SANGROL 200 MG FILM-COATED TABLET",
    "route": "ORAL",
    "substance": "SOFRAFENIB TOSYLATE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "SANTRYLINE 10 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "AMITRIPTYLINE HYDROCHLORIDE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "SANTRYLINE 25 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "AMITRIPTYLINE HYDROCHLORIDE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "SANTRYLINE 50 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "AMITRIPTYLINE HYDROCHLORIDE"
  },
  {
    "form": "CONCENTRATE FOR SOLUTION FOR INFUSION",
    "brand": "SAPHNELO 300 MG CONCENTRATE FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "ANIFROLUMAB"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "SAPOFEN 400 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "IBUPROFEN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "SAPOFEN 600 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "IBUPROFEN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "SAPOFEN COLD AND FLU 200/30 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "IBUPROFEN + PSEUDOEPHEDRINE HCL"
  },
  {
    "form": "ORAL SUSPENSION",
    "brand": "SAPOFEN JUNIOR 100 MG/5ML ORAL SUSPENSION",
    "route": "ORAL",
    "substance": "IBUPROFEN"
  },
  {
    "form": "TABLET",
    "brand": "SARF 750 MG TABLET",
    "route": "ORAL",
    "substance": "CIPROFLOXACIN"
  },
  {
    "form": "SOLUTION FOR INJECTION IN PRE-FILLED PEN",
    "brand": "SAXENDA 6 MG/ML SOLUTION FOR INJECTION IN PRE-FILLED PEN",
    "route": "SC",
    "substance": "LIRAGLUTIDE"
  },
  {
    "form": "EMULSION FOR INJECTION/INFUSION",
    "brand": "SAYFOL 10 MG/ML EMULSION FOR INJECTION/INFUSION",
    "route": "IV",
    "substance": "PROPOFOL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "SCEMBLIX 20 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ASCIMINIB HYDROCHLORIDE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "SCEMBLIX 40 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ASCIMINIB HYDROCHLORIDE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "SCOLTA 10 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ROSUVASTATIN CALCIUM"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "SCOLTA 20 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ROSUVASTATIN CALCIUM"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "SCOLTA 40 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ROSUVASTATIN CALCIUM"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "SCOPINAL 10 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "HYOSCINE-N-BUTYL BROMIDE"
  },
  {
    "form": "TABLET",
    "brand": "SCOPINAL 10 MG TABLET",
    "route": "ORAL",
    "substance": "HYOSCINE-N-BUTYL BROMIDE"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "SCOPINAL 20 MG/ML SOLUTION FOR INJECTION",
    "route": "IV/IM/SC",
    "substance": "HYOSCINE-N-BUTYL BROMIDE"
  },
  {
    "form": "SYRUP",
    "brand": "SCOPINAL 5 MG/5ML SYRUP",
    "route": "ORAL",
    "substance": "HYOSCINE-N-BUTYL BROMIDE"
  },
  {
    "form": "TABLET",
    "brand": "SECNID 500 MG TABLET",
    "route": "ORAL",
    "substance": "SECINDAZOLE"
  },
  {
    "form": "SYRUP",
    "brand": "SEDALAC 3.35 G/5ML SYRUP",
    "route": "ORAL",
    "substance": "LACTULOSE"
  },
  {
    "form": "CONCENTRATE FOR SOLUTION FOR INFUSION",
    "brand": "SEDALERT 200 MCG/2ML CONCENTRATE FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "DEXMEDETOMIDINE"
  },
  {
    "form": "TABLET",
    "brand": "SEDOFAN 60/2.5 MG TABLET",
    "route": "ORAL",
    "substance": "PSEUDOEPHEDRINE HCL + TRIPROLIDINE HCL"
  },
  {
    "form": "INHALATION POWDER, HARD CAPSULE",
    "brand": "SEEBRI BREEZHALER 50 MCG INHALATION POWDER, HARD CAPSULE",
    "route": "INHALATION",
    "substance": "GLYCOPYRRONIUM BROMIDE"
  },
  {
    "form": "POWDER FOR ORAL SUSPENSION",
    "brand": "SEFARIN 125 MG/5ML POWDER FOR ORAL SUSPENSION",
    "route": "ORAL",
    "substance": "CEFDINIR"
  },
  {
    "form": "HARD CAPSULE",
    "brand": "SEFARIN 300 MG HARD CAPSULE",
    "route": "ORAL",
    "substance": "CEFDINIR"
  },
  {
    "form": "POWDER FOR SOLUTION FOR INJECTION",
    "brand": "SEFOXIME 1 G POWDER FOR SOLUTION FOR INJECTION",
    "route": "IM/IV",
    "substance": "CEFOTAXIME"
  },
  {
    "form": "POWDER FOR INJECTION",
    "brand": "SEFOZID 1 G POWDER FOR INJECTION",
    "route": "IV/IM",
    "substance": "CEFTAZIDIME"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "SEGAJET 100 MG/ML SOLUTION FOR INJECTION",
    "route": "IV",
    "substance": "SUGAMMADEX SODIUM"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "SEIZAM 1000 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "LEVETIRACETAM"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "SEIZAM 500 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "LEVETIRACETAM"
  },
  {
    "form": "DISPERSIBLE/CHEWABLE TABLET",
    "brand": "SEIZET 100 MG DISPERSIBLE/CHEWABLE TABLET",
    "route": "ORAL",
    "substance": "LAMOTRIGINE"
  },
  {
    "form": "DISPERSIBLE/CHEWABLE TABLET",
    "brand": "SEIZET 25 MG DISPERSIBLE/CHEWABLE TABLET",
    "route": "ORAL",
    "substance": "LAMOTRIGINE"
  },
  {
    "form": "DISPERSIBLE/CHEWABLE TABLET",
    "brand": "SEIZET 50 MG DISPERSIBLE/CHEWABLE TABLET",
    "route": "ORAL",
    "substance": "LAMOTRIGINE"
  },
  {
    "form": "CAPSULE",
    "brand": "SELEXIB 200 MG CAPSULE",
    "route": "ORAL",
    "substance": "CELECOXIB"
  },
  {
    "form": "CAPSULE",
    "brand": "SEMISTAURO 25 MG CAPSULE",
    "route": "ORAL",
    "substance": "MIDOSTAURIN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "SENERGY  10/160 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "AMLODIPINE + VALSARTAN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "SENERGY  5/160 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "AMLODIPINE + VALSARTAN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "SENERGY PLUS 10/160/12.5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "AMLODIPINE + VALSARTAN + HYDROCHLOROTHIAZIDE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "SENERGY PLUS 10/160/25 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "AMLODIPINE + VALSARTAN + HYDROCHLOROTHIAZIDE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "SENERGY PLUS 5/160/12.5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "AMLODIPINE + VALSARTAN + HYDROCHLOROTHIAZIDE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "SENERGY PLUS 5/160/25 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "AMLODIPINE + VALSARTAN + HYDROCHLOROTHIAZIDE"
  },
  {
    "form": "FILM -COATED TABLET",
    "brand": "SENSITYN 50/1000 MG FILM -COATED TABLET",
    "route": "ORAL",
    "substance": "VILDAGLIPTIN + METFORMIN HCL"
  },
  {
    "form": "FILM -COATED TABLET",
    "brand": "SENSITYN 50/850 MG FILM -COATED TABLET",
    "route": "ORAL",
    "substance": "VILDAGLIPTIN + METFORMIN HCL"
  },
  {
    "form": "NASAL SPRAY",
    "brand": "SEPTANAZAL FOR ADULT 1./50 MG/ML NASAL SPRAY",
    "route": "NASAL SPRAY",
    "substance": "XYLOMETAZOLINE HCL + DEXPANTHENOL"
  },
  {
    "form": "NASAL SPRAY",
    "brand": "SEPTANAZAL FOR CHILDREN 0.5/50 MG/ML NASAL SPRAY",
    "route": "NASAL",
    "substance": "XYLOMETAZOLINE HCL + DEXPANTHENOL"
  },
  {
    "form": "LOZENGES",
    "brand": "SEPTOLETE TOTAL 3/1 MG LOZENGES",
    "route": "ORAL",
    "substance": "BENZYDAMINE HYDROCHLORIDE + CETYLPYRIDINIUM CHLORIDE"
  },
  {
    "form": "LOZENGES",
    "brand": "SEPTOLETE TOTAL LEMON AND HONEY 3/1 MG LOZENGES",
    "route": "ORAL",
    "substance": "BENZYDAMINE HYDROCHLORIDE + CETYLPYRIDINIUM CHLORIDE"
  },
  {
    "form": "OROMUCOSAL SPRAY",
    "brand": "SEPTOLETE TOTAL SPRAY 1.5/5 MG/ML OROMUCOSAL SPRAY",
    "route": "ORAL",
    "substance": "BENZYDAMINE HYDROCHLORIDE + CETYLPYRIDINIUM CHLORIDE"
  },
  {
    "form": "TABLET",
    "brand": "SEPTRIN 400/80 MG TABLET",
    "route": "ORAL",
    "substance": "SULFAMETHOXAZOLE + TRIMETHOPRIM"
  },
  {
    "form": "TABLET",
    "brand": "SEPTRIN DS 800/160 MG TABLET",
    "route": "ORAL",
    "substance": "SULFAMETHOXAZOLE + TRIMETHOPRIM"
  },
  {
    "form": "ORAL SUSPENSION",
    "brand": "SEPTRIN PAEDIATRIC 200/40 MG/5ML ORAL SUSPENSION",
    "route": "ORAL",
    "substance": "SULFAMETHOXAZOLE + TRIMETHOPRIM"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "SERDOLECT 16 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "SERTINDOLE"
  },
  {
    "form": "INHALATION POWDER",
    "brand": "SERETIDE DISKUS 100/50 MCG INHALATION POWDER",
    "route": "INHALATION",
    "substance": "FLUTICASONE PROPIONATE + SALMETEROL XINAFOATE"
  },
  {
    "form": "INHALATION POWDER",
    "brand": "SERETIDE DISKUS 250/50 MCG INHALATION POWDER",
    "route": "INHALATION",
    "substance": "FLUTICASONE PROPIONATE + SALMETEROL XINAFOATE"
  },
  {
    "form": "INHALATION POWDER",
    "brand": "SERETIDE DISKUS 500/50 MCG INHALATION POWDER",
    "route": "INHALATION",
    "substance": "FLUTICASONE PROPIONATE + SALMETEROL XINAFOATE"
  },
  {
    "form": "PRESSURISED INHALATION, SUSPENSION",
    "brand": "SERETIDE MDI 125/25 MCG PRESSURISED INHALATION, SUSPENSION",
    "route": "INHALATION",
    "substance": "FLUTICASONE PROPIONATE + SALMETEROL XINAFOATE"
  },
  {
    "form": "PRESSURISED INHALATION, SUSPENSION",
    "brand": "SERETIDE MDI 50/25 MCG PRESSURISED INHALATION, SUSPENSION",
    "route": "INHALATION",
    "substance": "FLUTICASONE PROPIONATE + SALMETEROL XINAFOATE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "SEROQUEL 100 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "QUETIAPINE FUMARATE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "SEROQUEL 200 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "QUETIAPINE FUMARATE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "SEROQUEL 25 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "QUETIAPINE FUMARATE"
  },
  {
    "form": "PROLONGED-RELEASE TABLET",
    "brand": "SEROQUEL XR 200 MG PROLONGED-RELEASE TABLET",
    "route": "ORAL",
    "substance": "QUETIAPINE FUMARATE"
  },
  {
    "form": "PROLONGED-RELEASE TABLET",
    "brand": "SEROQUEL XR 300 MG PROLONGED-RELEASE TABLET",
    "route": "ORAL",
    "substance": "QUETIAPINE FUMARATE"
  },
  {
    "form": "PROLONGED-RELEASE TABLET",
    "brand": "SEROQUEL XR 400 MG PROLONGED-RELEASE TABLET",
    "route": "ORAL",
    "substance": "QUETIAPINE FUMARATE"
  },
  {
    "form": "PROLONGED-RELEASE TABLET",
    "brand": "SEROQUEL XR 50 MG PROLONGED-RELEASE TABLET",
    "route": "ORAL",
    "substance": "QUETIAPINE FUMARATE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "SEROXAT 20 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "PAROXETINE HCL"
  },
  {
    "form": "TABLET",
    "brand": "SEROXAT CR 12.5 MG TABLET",
    "route": "ORAL",
    "substance": "PAROXETINE HCL"
  },
  {
    "form": "TABLET",
    "brand": "SEROXAT CR 25 MG TABLET",
    "route": "ORAL",
    "substance": "PAROXETINE HCL"
  },
  {
    "form": "CAPSULE",
    "brand": "SESMO 20 MG  CAPSULE",
    "route": "ORAL",
    "substance": "ESOMEPRAZOLE MAGNESIUM TRIHYDRATE"
  },
  {
    "form": "CAPSULE",
    "brand": "SESMO 40 MG  CAPSULE",
    "route": "ORAL",
    "substance": "ESOMEPRAZOLE MAGNESIUM TRIHYDRATE"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "SETRON 4 MG/2ML SOLUTION FOR INJECTION",
    "route": "IV",
    "substance": "ONDANSETRON"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "SETRON 8 MG/4ML SOLUTION FOR INJECTION",
    "route": "IV",
    "substance": "ONDANSETRON"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "SEVIKAR 20/10 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "OLMESARTAN MEDOXOMIL + AMLODEPINE BESYLATE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "SEVIKAR 20/5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "OLMESARTAN MEDOXOMIL + AMLODEPINE BESYLATE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "SEVIKAR 40/10 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "OLMESARTAN MEDOXOMIL + AMLODEPINE BESYLATE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "SEVIKAR 40/5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "OLMESARTAN MEDOXOMIL + AMLODEPINE BESYLATE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "SEVIKAR HCT 20/5/12.5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "OLMESARTAN MEDOXOMIL + AMLODIPINE BESYLATE + HYDROCHLOROTHIAZIDE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "SEVIKAR HCT 40/10/12.5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "OLMESARTAN MEDOXOMIL + AMLODIPINE BESYLATE + HYDROCHLOROTHIAZIDE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "SEVIKAR HCT 40/10/25 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "OLMESARTAN MEDOXOMIL + AMLODIPINE BESYLATE + HYDROCHLOROTHIAZIDE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "SEVIKAR HCT 40/5/12.5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "OLMESARTAN MEDOXOMIL + AMLODIPINE BESYLATE + HYDROCHLOROTHIAZIDE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "SEVIKAR HCT 40/5/25 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "OLMESARTAN MEDOXOMIL + AMLODIPINE BESYLATE + HYDROCHLOROTHIAZIDE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "SEVITENSE 20/10 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "OLMESARTAN MEDOXOMIL + AMLODEPINE BESYLATE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "SEVITENSE 20/5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "OLMESARTAN MEDOXOMIL + AMLODEPINE BESYLATE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "SEVITENSE 40/10 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "OLMESARTAN MEDOXOMIL + AMLODEPINE BESYLATE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "SEVITENSE 40/5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "OLMESARTAN MEDOXOMIL + AMLODEPINE BESYLATE"
  },
  {
    "form": "INHALATION SOLUTION",
    "brand": "SEVOFLURANE 100 % INHALATION SOLUTION",
    "route": "INHALATION",
    "substance": "SEVOFLURANE"
  },
  {
    "form": "INHALATION SOLUTION",
    "brand": "SEVOFLURANE USP  100 % INHALATION SOLUTION",
    "route": "INHALATION",
    "substance": "SEVOFLURANE"
  },
  {
    "form": "INHALATION SOLUTION",
    "brand": "SEVOFLURANE, USP 100 % INHALATION SOLUTION",
    "route": "INHALATION",
    "substance": "SEVOFLURANE"
  },
  {
    "form": "POWDER AND SUSPENSION FOR SUSPENSION FOR INJECTION",
    "brand": "SHINGRIX 50 MCG/0.5ML POWDER AND SUSPENSION FOR SUSPENSION FOR INJECTION",
    "route": "IM",
    "substance": "VARICELLA ZOSTER VIRUS GLYCOPROTEIN E"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "SIACRET 100 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "SITAGLIPTIN PHOSPHATE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "SIACRET 50 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "SITAGLIPTIN PHOSPHATE"
  },
  {
    "form": "TABLET",
    "brand": "SIFROL 0.18 MG TABLET",
    "route": "ORAL",
    "substance": "PRAMIPEXOLE"
  },
  {
    "form": "POWDER AND SOLVENT FOR SUSPENSION FOR INJECTION",
    "brand": "SIGNIFOR LAR 20 MG POWDER AND SOLVENT FOR SUSPENSION FOR INJECTION",
    "route": "IM",
    "substance": "PASIREOTIDE PAMOATE"
  },
  {
    "form": "POWDER AND SOLVENT FOR SUSPENSION FOR INJECTION",
    "brand": "SIGNIFOR LAR 40 MG POWDER AND SOLVENT FOR SUSPENSION FOR INJECTION",
    "route": "IM",
    "substance": "PASIREOTIDE PAMOATE"
  },
  {
    "form": "POWDER AND SOLVENT FOR SUSPENSION FOR INJECTION",
    "brand": "SIGNIFOR LAR 60 MG POWDER AND SOLVENT FOR SUSPENSION FOR INJECTION",
    "route": "IM",
    "substance": "PASIREOTIDE PAMOATE"
  },
  {
    "form": "POWDER FOR INTRAVESICAL SOLUTION",
    "brand": "SII-ONCO-BCG 40 MG/ML POWDER FOR INTRAVESICAL SOLUTION",
    "route": "INTRAVESICAL",
    "substance": "BACILLUS CALMETTE-GUERIN STRAIN 40 MG/ML \n[BETWEEN 1-19.2 X 10^8 COLONY FORMING UNITS (CFU)]"
  },
  {
    "form": "FILM-COATED TABLET",
    "brand": "SIKLOS 100 MG  FILM-COATED TABLET",
    "route": "ORAL",
    "substance": "HYDROXYCARBAMIDE"
  },
  {
    "form": "FILM-COATED TABLET",
    "brand": "SIKLOS 1000 MG  FILM-COATED TABLET",
    "route": "ORAL",
    "substance": "HYDROXYCARBAMIDE"
  },
  {
    "form": "CREAM",
    "brand": "SILVADIAZINE 1 % CREAM",
    "route": "TOPICAL",
    "substance": "SILVER SULFADIAZINE"
  },
  {
    "form": "TOPICAL SPRAY",
    "brand": "SILVIRBURN 1 % TOPICAL SPRAY",
    "route": "TOPICAL",
    "substance": "SILVER SULFADIAZINE"
  },
  {
    "form": "EYE DROPS",
    "brand": "SIMBRINZA  10/2 MG /ML EYE DROPS",
    "route": "OPTHALMIC",
    "substance": "BRINZOLAMIDE +BRIMONIDINE TARTRATE"
  },
  {
    "form": "TABLET",
    "brand": "SIMCOR 10 MG TABLET",
    "route": "ORAL",
    "substance": "SIMVASTATIN"
  },
  {
    "form": "TABLET",
    "brand": "SIMCOR 20 MG TABLET",
    "route": "ORAL",
    "substance": "SIMVASTATIN"
  },
  {
    "form": "SOLUTION FOR INJECTION IN PRE-FILLED PEN",
    "brand": "SIMPONI 50 MG/0.5ML SOLUTION FOR INJECTION IN PRE-FILLED PEN",
    "route": "SC",
    "substance": "GOLIMUMAB"
  },
  {
    "form": "POWDER AND SOLVENT FOR SOLUTION FOR INJECTION/INFUSION",
    "brand": "SIMULECT 20 MG POWDER AND SOLVENT FOR SOLUTION FOR INJECTION/INFUSION",
    "route": "IV",
    "substance": "BASILIXIMAB"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "SIMVAGEN 10 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "SIMVASTATIN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "SIMVAGEN 20 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "SIMVASTATIN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "SIMVAGEN 40 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "SIMVASTATIN"
  },
  {
    "form": "SYRUP",
    "brand": "SINECOD 1.5 MG/ML SYRUP",
    "route": "ORAL",
    "substance": "BUTAMIRATE CITRATE"
  },
  {
    "form": "ORAL DROPS",
    "brand": "SINECOD 5 MG/ML ORAL DROPS",
    "route": "ORAL",
    "substance": "BUTAMIRATE CITRATE"
  },
  {
    "form": "TABLET",
    "brand": "SINEMET 250/25 MG TABLET",
    "route": "ORAL",
    "substance": "LEVODOPA + CARBIDOPA"
  },
  {
    "form": "ORAL DROPS",
    "brand": "SINEO 1 MG/ML ORAL DROPS",
    "route": "ORAL",
    "substance": "DIMETINDENE MALEATE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "SINGULAIR 10 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "MONTELUKAST SODIUM"
  },
  {
    "form": "GRANULES",
    "brand": "SINGULAIR 4 MG GRANULES",
    "route": "ORAL",
    "substance": "MONTELUKAST SODIUM"
  },
  {
    "form": "CHEWABLE TABLET",
    "brand": "SINGULAIR PAEDIATRIC 4 MG CHEWABLE TABLET",
    "route": "ORAL",
    "substance": "MONTELUKAST SODIUM"
  },
  {
    "form": "CHEWABLE TABLET",
    "brand": "SINGULAIR PAEDIATRIC 5 MG CHEWABLE TABLET",
    "route": "ORAL",
    "substance": "MONTELUKAST SODIUM"
  },
  {
    "form": "NASAL SPRAY",
    "brand": "SINOCORT MDNS 0.05 % NASAL SPRAY",
    "route": "NASAL",
    "substance": "MOMETASONE FUROATE"
  },
  {
    "form": "TABLET",
    "brand": "SIRDALUD 2 MG TABLET",
    "route": "ORAL",
    "substance": "TIZANIDINE"
  },
  {
    "form": "PRESSURISED INHALATION",
    "brand": "SIRDUPLA 25/125 MCG PRESSURISED INHALATION",
    "route": "PRESSURISED INHALATION, SUSPENSION",
    "substance": "SALMETEROL XINAFOATE+ FLUTICASONE PROPIONATE"
  },
  {
    "form": "PRESSURISED INHALATION",
    "brand": "SIRDUPLA 25/250 MCG PRESSURISED INHALATION",
    "route": "PRESSURISED INHALATION, SUSPENSION",
    "substance": "SALMETEROL XINAFOATE+ FLUTICASONE PROPIONATE"
  },
  {
    "form": "TABLET",
    "brand": "SIRTURO 100 MG TABLET",
    "route": "ORAL",
    "substance": "BEDAQUILINE FUMARATE"
  },
  {
    "form": "SOLUTION FOR INJECTION/INFUSION",
    "brand": "SISACURE 2 MG/ML SOLUTION FOR INJECTION/INFUSION",
    "route": "IV",
    "substance": "CISATRACURIUM"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "SITA 100 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "SITAGLIPTIN PHOSPHATE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "SITA 50 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "SITAGLIPTIN PHOSPHATE"
  },
  {
    "form": "FILM-COATED TABLET",
    "brand": "SITAGEN 100 MG FILM-COATED TABLET",
    "route": "ORAL",
    "substance": "SITAGLIPTIN"
  },
  {
    "form": "FILM-COATED TABLET",
    "brand": "SITAGEN 50 MG FILM-COATED TABLET",
    "route": "ORAL",
    "substance": "SITAGLIPTIN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "SITASTAD 100 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "SITAGLIPTIN HCL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "SITASTAD 50 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "SITAGLIPTIN HCL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "SITAVIC 50/1000 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "SITAGLIPTIN PHOSPHATE MONOHYDRATE + METFORMIN HYDROCHLORIDE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "SITAVIC 50/850 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "SITAGLIPTIN PHOSPHATE MONOHYDRATE + METFORMIN HYDROCHLORIDE"
  },
  {
    "form": "CONCENTRATE FOR SOLUTION FOR INFUSION",
    "brand": "SITOVAB 130 MG/26ML CONCENTRATE FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "USTEKINUMAB"
  },
  {
    "form": "SOLUTION FOR SUBCUTANEOUS INJECTION",
    "brand": "SITOVAB 45 MG/0.5ML SOLUTION FOR SUBCUTANEOUS INJECTION",
    "route": "SC",
    "substance": "USTEKINUMAB"
  },
  {
    "form": "SOLUTION FOR SUBCUTANEOUS INJECTION",
    "brand": "SITOVAB 90 MG/ML SOLUTION FOR SUBCUTANEOUS INJECTION",
    "route": "SC",
    "substance": "USTEKINUMAB"
  },
  {
    "form": "CREAM",
    "brand": "SKINOREN 20 % CREAM",
    "route": "TOPICAL",
    "substance": "AZELAIC ACID"
  },
  {
    "form": "HARD CAPSULE",
    "brand": "SKYCLARYS 50 MG HARD CAPSULE",
    "route": "ORAL",
    "substance": "OMAVELOXOLONE"
  },
  {
    "form": "POWDER FOR SOLUTION FOR INJECTION/INFUSION",
    "brand": "SKYNEM 1000 MG POWDER FOR SOLUTION FOR INJECTION/INFUSION",
    "route": "IV",
    "substance": "MEROPENEM TRIHYDRATE"
  },
  {
    "form": "POWDER FOR SOLUTION FOR INJECTION/INFUSION",
    "brand": "SKYNEM 500 MG POWDER FOR SOLUTION FOR INJECTION/INFUSION",
    "route": "IV",
    "substance": "MEROPENEM TRIHYDRATE"
  },
  {
    "form": "SOLUTION FOR INJECTION IN PRE-FILLED PEN",
    "brand": "SKYRIZI 150 MG/ML SOLUTION FOR INJECTION IN PRE-FILLED PEN",
    "route": "SC",
    "substance": "RISANKIZUMAB"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "SKYRIZI 360 MG/2.4ML SOLUTION FOR INJECTION",
    "route": "SC",
    "substance": "RISANKIZUMAB"
  },
  {
    "form": "CONCENTRATE FOR SOLUTION FOR INFUSION",
    "brand": "SKYRIZI 600 MG/10ML CONCENTRATE FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "RISANKIZUMAB"
  },
  {
    "form": "SOLUTION FOR INJECTION IN PRE-FILLED SYRINGE",
    "brand": "SKYRIZI 75 MG/0.83ML SOLUTION FOR INJECTION IN PRE-FILLED SYRINGE",
    "route": "SC",
    "substance": "RISANKIZUMAB"
  },
  {
    "form": "ORAL SOLUTION",
    "brand": "SLEPLAG 1 MG/ML ORAL SOLUTION",
    "route": "ORAL",
    "substance": "MELATONIN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "SLINDA 4 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "DROSPIRENONE"
  },
  {
    "form": "EMULSION FOR INFUSION",
    "brand": "SMOFKABIVEN PERIPHERAL 13 + 10 +20 % EMULSION FOR INFUSION",
    "route": "IV",
    "substance": "GLUCOSE+AMINO ACID SOLUTION WITH ELECTROLYTE (AMINOVEN)+ SMOFLIPID"
  },
  {
    "form": "EMULSION FOR INFUSION",
    "brand": "SMOFLIPID 20 % EMULSION FOR INFUSION",
    "route": "IV",
    "substance": "1000 ML OF EMULSION FOR INFUSION CONTAIN: SOYA-BEAN OIL, REFINED 60 G + TRIGLYCERIDES, MEDIUM CHAIN 60 G + OLIVE OIL, REFINED 50 G + FISH OIL, RICH IN OMEGA-3-ACIDS 30 G"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "SNAFI 20 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "TADALAFIL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "SNAFI 5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "TADALAFIL"
  },
  {
    "form": "POWDER",
    "brand": "SODANOR 99.934 % W/W POWDER",
    "route": "ORAL/RECTAL",
    "substance": "SODIUM POLYSTYRENE SULFONATE"
  },
  {
    "form": "SOLUTION FOR INFUSION",
    "brand": "SODIUM CHLORIDE 0.225% AND DEXRTOSE 5% 0.225/5 % W/V SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "SODIUM CHLORIDE + DEXTROSE"
  },
  {
    "form": "SOLUTION FOR INFUSION",
    "brand": "SODIUM CHLORIDE 0.45 % W/V SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "SODIUM CHLORIDE"
  },
  {
    "form": "SOLUTION FOR INFUSION",
    "brand": "SODIUM CHLORIDE 0.45% AND DEXRTOSE 5% 0.45/5 % W/V SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "SODIUM CHLORIDE + DEXTROSE"
  },
  {
    "form": "SOLUTION FOR INFUSION",
    "brand": "SODIUM CHLORIDE 0.45% AND GLUCOSE 5% 0.45/5 % W/V SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "SODIUM CHLORIDE + GLUCOSE MONOHYDRATE"
  },
  {
    "form": "SOLUTION FOR INFUSION",
    "brand": "SODIUM CHLORIDE 0.45% SOLUTION FOR INFUSION IN VIAFLEX 0.45 % W/V SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "SODIUM CHLORIDE"
  },
  {
    "form": "SOLUTION FOR INFUSION",
    "brand": "SODIUM CHLORIDE 0.45% W/V AND DEXTROSE 5% W/V 0.45/5 % W/V SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "SODIUM CHLORIDE + DEXTROSE MONOHYDRATE"
  },
  {
    "form": "SOLUTION FOR INFUSION",
    "brand": "SODIUM CHLORIDE 0.9 % W/V SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "SODIUM CHLORIDE"
  },
  {
    "form": "SOLUTION FOR INFUSION",
    "brand": "SODIUM CHLORIDE 0.9% AND GLUCOSE 5% 0.9/5 % W/V SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "SODIUM CHLORIDE + GLUCOSE MONOHYDRATE"
  },
  {
    "form": "SOLUTION FOR INFUSION",
    "brand": "SODIUM CHLORIDE 0.9% SOLUTION FOR INFUSION IN VIAFLEX 0.9 % W/V SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "SODIUM CHLORIDE"
  },
  {
    "form": "SOLUTION FOR INFUSION",
    "brand": "SODIUM CHLORIDE 0.9% SOLUTION FOR IV INFUSION IN VIAFLEX 0.9 %W/V SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "SODIUM CHLORIDE"
  },
  {
    "form": "SOLUTION FOR INFUSION",
    "brand": "SODIUM CHLORIDE 0.9% W/V AND DEXRTOSE 5%W/V 0.9/5 % W/V SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "SODIUM CHLORIDE + DEXTROSE"
  },
  {
    "form": "SOLUTION FOR INFUSION",
    "brand": "SODIUM CHLORIDE 0.9% W/V AND DEXTROSE 5% W/V 0.9/5 % W/V SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "SODIUM CHLORIDE + DEXTROSE MONOHYDRATE"
  },
  {
    "form": "SOLUTION FOR INFUSION",
    "brand": "SODIUM CHLORIDE 0.9% W/V B. BRAUN 0.9 % SOLUTION FOR INFUSION",
    "route": "IV/IM/SC",
    "substance": "SODIUM CHLORIDE"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "SODIUM CHLORIDE 0.9% W/V B. BRAUN 0.9 % SOLUTION FOR INJECTION",
    "route": "IV/IM/SC",
    "substance": "SODIUM CHLORIDE"
  },
  {
    "form": "SOLUTION FOR INFUSION",
    "brand": "SODIUM CHLORIDE 10 % W/V SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "SODIUM CHLORIDE"
  },
  {
    "form": "SOLUTION FOR INFUSION",
    "brand": "SODIUM CHLORIDE 3 % W/V SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "SODIUM CHLORIDE"
  },
  {
    "form": "SOLUTION FOR INFUSION",
    "brand": "SODIUM CHLORIDE INTRAVENOUS INFUSION BP  0.9 %W/V SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "SODIUM CHLORIDE"
  },
  {
    "form": "SOLUTION FOR INFUSION",
    "brand": "SODIUM CHLORIDE INTRAVENOUS INFUSION BP 0.9 % SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "SODIUM CHLORIDE"
  },
  {
    "form": "EAR/EYE DROPS",
    "brand": "SOFRADEX 0.076/0.5/0.005 % W/V EAR/EYE DROPS",
    "route": "OTIC/OPHTHALMIC",
    "substance": "DEXAMETHASONE + FRAMYCETIN SULFATE + GRAMICIDIN"
  },
  {
    "form": "CAPSULE",
    "brand": "SOICARBY 40/1100 MG/MG CAPSULE",
    "route": "ORAL",
    "substance": "OMEPRAZOLE + SODIUM BICARBONATE"
  },
  {
    "form": "SOLUTION FOR INHALATION",
    "brand": "SOJOURN 100 %V/V SOLUTION FOR INHALATION",
    "route": "INHALATION",
    "substance": "SEVOFLURANE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "SOLFISAN 10 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "SOLIFENACIN SUCCINATE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "SOLFISAN 5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "SOLIFENACIN SUCCINATE"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "SOLIQUA SOLOSTAR   SOLUTION FOR INJECTION",
    "route": "SC",
    "substance": "INSULIN GLARGINE 100U/ML + LIXISENATIDE 33MCG/ML"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "SOLIQUA SOLOSTAR   SOLUTION FOR INJECTION",
    "route": "SC",
    "substance": "INSULIN GLARGINE 100U/ML + LIXISENATIDE 50MCG/ML"
  },
  {
    "form": "TABLET",
    "brand": "SOLOTIK 100 MG TABLET",
    "route": "ORAL",
    "substance": "SERTRALINE HCL"
  },
  {
    "form": "TABLET",
    "brand": "SOLOTIK 50 MG TABLET",
    "route": "ORAL",
    "substance": "SERTRALINE HCL"
  },
  {
    "form": "EFFERVESCENT TABLET",
    "brand": "SOLPADEINE SOLUBLE 500/8/30 MG EFFERVESCENT TABLET",
    "route": "ORAL",
    "substance": "PARACETAMOL + CODEINE PHOSPHATE + CAFFEINE"
  },
  {
    "form": "POWDER FOR SOLUTION FOR INJECTION",
    "brand": "SOLU-CORTEF 100 MG POWDER FOR SOLUTION FOR INJECTION",
    "route": "IV/IM",
    "substance": "HYDROCORTISONE SODIUM SUCCINATE"
  },
  {
    "form": "POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "brand": "SOLU-CORTEF 250 MG POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "route": "IV/IM",
    "substance": "HYDROCORTISONE SODIUM SUCCINATE"
  },
  {
    "form": "POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "brand": "SOLU-MEDROL 1000 MG POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "route": "IV/IM",
    "substance": "METHYLPREDNISOLONE SODIUM SUCCINATE"
  },
  {
    "form": "POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "brand": "SOLU-MEDROL 125 MG POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "route": "IV/IM",
    "substance": "METHYLPREDNISOLONE SODIUM SUCCINATE"
  },
  {
    "form": "POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "brand": "SOLU-MEDROL 40 MG POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "route": "IV/IM",
    "substance": "METHYLPREDNISOLONE SODIUM SUCCINATE"
  },
  {
    "form": "POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "brand": "SOLU-MEDROL 500 MG POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "route": "IV/IM",
    "substance": "METHYLPREDNISOLONE SODIUM SUCCINATE"
  },
  {
    "form": "POWDER FOR ORAL SOLUTION",
    "brand": "SOLVAST 50 MG POWDER FOR ORAL SOLUTION",
    "route": "ORAL",
    "substance": "DICLOFENAC POTASSIUM"
  },
  {
    "form": "SYRUP",
    "brand": "SOLVEX 250 MG/5ML SYRUP",
    "route": "ORAL",
    "substance": "CARBOXYMETHYL CYSTEINE"
  },
  {
    "form": "POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "brand": "SOMATOSTATIN-EUMEDICA 250 MCG POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "route": "IV",
    "substance": "SOMATOSTATIN ACETATE HYDRATE"
  },
  {
    "form": "POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "brand": "SOMATOSTATIN-EUMEDICA 3 MG POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "route": "IV",
    "substance": "SOMATOSTATIN ACETATE HYDRATE"
  },
  {
    "form": "PROLONGED RELEASE SOLUTION FOR INJECTION",
    "brand": "SOMATULINE AUTOGEL 120 MG PROLONGED RELEASE SOLUTION FOR INJECTION",
    "route": "SC",
    "substance": "LANREOTIDE ACETATE"
  },
  {
    "form": "PROLONGED RELEASE SOLUTION FOR INJECTION",
    "brand": "SOMATULINE AUTOGEL 60 MG PROLONGED RELEASE SOLUTION FOR INJECTION",
    "route": "SC",
    "substance": "LANREOTIDE ACETATE"
  },
  {
    "form": "PROLONGED RELEASE SOLUTION FOR INJECTION",
    "brand": "SOMATULINE AUTOGEL 90 MG PROLONGED RELEASE SOLUTION FOR INJECTION",
    "route": "SC",
    "substance": "LANREOTIDE ACETATE"
  },
  {
    "form": "SUGAR COATED TABLET",
    "brand": "SONGHA NIGHT 120/80 MG SUGAR COATED TABLET",
    "route": "ORAL",
    "substance": "DRY EXTRACT OF VALERIAN ROOTS + DRY EXTRACT OF MELISSA LEAVES"
  },
  {
    "form": "SYRUP",
    "brand": "SOOLAN 1/50/2.5 MG/5ML SYRUP",
    "route": "ORAL",
    "substance": "CHLORPHENIRAMINE MALEATE + GUAIFENESIN + PHENYLEPHRINE HCL"
  },
  {
    "form": "CREAM",
    "brand": "SOOLANTRA 10 MG/G CREAM",
    "route": "TOPICAL",
    "substance": "IVERMECTIN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "SORASTAD 200 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "SORAFENIB TOSYLATE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "SORTIVA 50 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "LOSARTAN POTASSIUM"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "SORTIVA FORTE 100 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "LOSARTAN POTASSIUM"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "SORTIVA-H 100/12.5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "LOSARTAN POTASSIUM + HYDROCHLOROTHIAZIDE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "SORTIVA-H 100/25 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "LOSARTAN POTASSIUM + HYDROCHLOROTHIAZIDE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "SORTIVA-H 50/12.5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "LOSARTAN POTASSIUM + HYDROCHLOROTHIAZIDE"
  },
  {
    "form": "CAPSULE",
    "brand": "SOTIRA 10 MG CAPSULE",
    "route": "ORAL",
    "substance": "LENALIDOMIDE"
  },
  {
    "form": "CAPSULE",
    "brand": "SOTIRA 15 MG CAPSULE",
    "route": "ORAL",
    "substance": "LENALIDOMIDE"
  },
  {
    "form": "CAPSULE",
    "brand": "SOTIRA 25 MG CAPSULE",
    "route": "ORAL",
    "substance": "LENALIDOMIDE"
  },
  {
    "form": "CAPSULE",
    "brand": "SOTIRA 5 MG CAPSULE",
    "route": "ORAL",
    "substance": "LENALIDOMIDE"
  },
  {
    "form": "TABLET",
    "brand": "SPASMEX 30 MG TABLET",
    "route": "ORAL",
    "substance": "TROSPIUM CHLORIDE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "SPASMOMEN 40 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "OTILONIUM BROMIDE"
  },
  {
    "form": "CAPSULE",
    "brand": "SPASMONAL 60 MG CAPSULE",
    "route": "ORAL",
    "substance": "ALVERINE CITRATE"
  },
  {
    "form": "TABLET",
    "brand": "SPECTROMAX 250 MG TABLET",
    "route": "ORAL",
    "substance": "CLARITHROMYCIN"
  },
  {
    "form": "TABLET",
    "brand": "SPECTROMAX 500 MG TABLET",
    "route": "ORAL",
    "substance": "CLARITHROMYCIN"
  },
  {
    "form": "GRANULES",
    "brand": "SPEDIFEN 600 MG GRANULES",
    "route": "ORAL",
    "substance": "IBUPROFEN"
  },
  {
    "form": "TABLET",
    "brand": "SPEDRA 100 MG TABLET",
    "route": "ORAL",
    "substance": "AVANAFIL"
  },
  {
    "form": "TABLET",
    "brand": "SPEDRA 200 MG TABLET",
    "route": "ORAL",
    "substance": "AVANAFIL"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "SPINRAZA 12 MG/5ML SOLUTION FOR INJECTION",
    "route": "INTRATHECAL",
    "substance": "NUSINERSEN"
  },
  {
    "form": "INHALATION SOLUTION",
    "brand": "SPIRIVA RESPIMAT 2.5 MCG INHALATION SOLUTION",
    "route": "INHALATION",
    "substance": "TIOTROPIUM BROMIDE"
  },
  {
    "form": "NASAL SPRAY SOLUTION",
    "brand": "SPRAVATO 28 MG/DEVICE NASAL SPRAY SOLUTION",
    "route": "NASAL",
    "substance": "ESKETAMINE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "STALEVO 100/25/200 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "LEVODOPA + CARBIDOPA + ENTACAPONE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "STALEVO 150/37.5/200 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "LEVODOPA + CARBIDOPA + ENTACAPONE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "STALEVO 200/50/200 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "LEVODOPA + CARBIDOPA + ENTACAPONE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "STALEVO 50/12.5/200 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "LEVODOPA + CARBIDOPA + ENTACAPONE"
  },
  {
    "form": "TABLET",
    "brand": "STAMLO 10 MG  TABLET",
    "route": "ORAL",
    "substance": "AMLODIPINE"
  },
  {
    "form": "TABLET",
    "brand": "STAMLO 5 MG  TABLET",
    "route": "ORAL",
    "substance": "AMLODIPINE"
  },
  {
    "form": "TABLET",
    "brand": "STANLIP 160 MG TABLET",
    "route": "ORAL",
    "substance": "FENOFIBRATE"
  },
  {
    "form": "OINTMENT",
    "brand": "STAQUIS  2 % OINTMENT",
    "route": "TOPICAL",
    "substance": "CRISABOROLE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "STATURIC 40 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "FEBUXOSTAT"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "STATURIC 80 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "FEBUXOSTAT"
  },
  {
    "form": "CONCENTRATE FOR SOLUTION FOR INFUSION",
    "brand": "STELARA 130 MG/26ML CONCENTRATE FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "USTEKINUMAB"
  },
  {
    "form": "SOLUTION FOR INJECTION IN PRE-FILLED SYRINGE",
    "brand": "STELARA 45 MG/0.5ML SOLUTION FOR INJECTION IN PRE-FILLED SYRINGE",
    "route": "SC",
    "substance": "USTEKINUMAB"
  },
  {
    "form": "SOLUTION FOR INJECTION IN PRE-FILLED SYRINGE",
    "brand": "STELARA 90 MG/ML SOLUTION FOR INJECTION IN PRE-FILLED SYRINGE",
    "route": "SC",
    "substance": "USTEKINUMAB"
  },
  {
    "form": "SOLVENT FOR PARENTERAL USE",
    "brand": "STERILE WATER FOR INJECTION   SOLVENT FOR PARENTERAL USE",
    "route": "PARENTERAL",
    "substance": "WATER FOR INJECTION"
  },
  {
    "form": "WATER FOR INJECTION",
    "brand": "STERILE WATER FOR INJECTION HYPOTONIC BP   WATER FOR INJECTION",
    "route": "IV/IM",
    "substance": "WATER FOR INJECTION"
  },
  {
    "form": "IRRIGATION SOLUTION",
    "brand": "STERILE WATER FOR IRRIGATION   IRRIGATION SOLUTION",
    "route": "TOPICAL",
    "substance": "WATER FOR INJECTION"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "STIVARGA 40 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "REGORAFENIB"
  },
  {
    "form": "SYRUP",
    "brand": "STOPKOF 131.5/13.5 MG/5ML SYRUP",
    "route": "ORAL",
    "substance": "AMMONIUM CHLORIDE + DIPHENHYDRAMINE HCL"
  },
  {
    "form": "SYRUP",
    "brand": "STOPKOF P 7 MG/5ML SYRUP",
    "route": "ORAL",
    "substance": "DIPHENHYDRAMINE HCL"
  },
  {
    "form": "TABLET",
    "brand": "STORILAT 200 MG TABLET",
    "route": "ORAL",
    "substance": "CARBAMAZAPINE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "STORVAS 10 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ATORVASTATIN CALCIUM TRIHYDRATE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "STORVAS 20 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ATORVASTATIN CALCIUM TRIHYDRATE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "STORVAS 40 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ATORVASTATIN CALCIUM TRIHYDRATE"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "STRENSIQ 18 MG/0.45ML SOLUTION FOR INJECTION",
    "route": "SC",
    "substance": "ASFOTASE ALFA"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "STRENSIQ 28 MG/0.7ML SOLUTION FOR INJECTION",
    "route": "SC",
    "substance": "ASFOTASE ALFA"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "STRENSIQ 40 MG/ML SOLUTION FOR INJECTION",
    "route": "SC",
    "substance": "ASFOTASE ALFA"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "STRENSIQ 80 MG/0.8ML SOLUTION FOR INJECTION",
    "route": "SC",
    "substance": "ASFOTASE ALFA"
  },
  {
    "form": "LOZENGES",
    "brand": "STREPSILS INTENSIVE (HONEY & LEMON) 8.75 MG LOZENGES",
    "route": "ORAL",
    "substance": "FLURBIPROFEN"
  },
  {
    "form": "CUTANEOUS SPRAY",
    "brand": "STUD 100 DESENSITIZING SPRAY 9.6 % W/W CUTANEOUS SPRAY",
    "route": "TOPICAL",
    "substance": "LIDOCAINE"
  },
  {
    "form": "TABLET",
    "brand": "SUCRAZIDE 5 MG TABLET",
    "route": "ORAL",
    "substance": "GLIPIZIDE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "SULFI 10 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "SOLIFENACIN SUCCINATE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "SULFI 5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "SOLIFENACIN SUCCINATE"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "SUMADIX 200 MG/2ML SOLUTION FOR INJECTION",
    "route": "IV",
    "substance": "SUGAMMADEX SODIUM"
  },
  {
    "form": "FILM-COATED TABLET",
    "brand": "SUMAREX 100 MG FILM-COATED TABLET",
    "route": "ORAL",
    "substance": "SUMATRIPTAN SUCCINATE"
  },
  {
    "form": "FILM-COATED TABLET",
    "brand": "SUMAREX 50 MG FILM-COATED TABLET",
    "route": "ORAL",
    "substance": "SUMATRIPTAN SUCCINATE"
  },
  {
    "form": "OINTMENT",
    "brand": "SUMO 0.25 % W/W OINTMENT",
    "route": "TOPICAL",
    "substance": "BETA-SITOSTEROL"
  },
  {
    "form": "SOLVENT FOR PARENTERAL USE",
    "brand": "SUPERAMP   SOLVENT FOR PARENTERAL USE",
    "route": "IV",
    "substance": "STERILIZED WATER FOR INJECTION"
  },
  {
    "form": "OINTMENT",
    "brand": "SUPIROCIN 2 % OINTMENT",
    "route": "TOPICAL",
    "substance": "MUPIROCIN"
  },
  {
    "form": "INHALATION SOLUTION",
    "brand": "SUPRANE 100 % INHALATION SOLUTION",
    "route": "INHALATION",
    "substance": "DESFLURANE"
  },
  {
    "form": "ORAL SUSPENSION",
    "brand": "SUPRAX 100 MG/5ML ORAL SUSPENSION",
    "route": "ORAL",
    "substance": "CEFIXIME"
  },
  {
    "form": "CAPSULE",
    "brand": "SUPRAX 200 MG CAPSULE",
    "route": "ORAL",
    "substance": "CEFIXIME"
  },
  {
    "form": "CAPSULE",
    "brand": "SUPRAX 400 MG CAPSULE",
    "route": "ORAL",
    "substance": "CEFIXIME"
  },
  {
    "form": "ORAL SUSPENSION",
    "brand": "SUPRAX DS 200 MG/5ML ORAL SUSPENSION",
    "route": "ORAL",
    "substance": "CEFIXIME"
  },
  {
    "form": "TABLET",
    "brand": "SUPRAZOLE 200 MG TABLET",
    "route": "ORAL",
    "substance": "METRONIDAZOLE"
  },
  {
    "form": "SUSPENSION FOR INJECTION",
    "brand": "SURVANTA 25 MG/ML SUSPENSION FOR INJECTION",
    "route": "INTRATRACHEAL",
    "substance": "BERACTANT"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "SUSTANON 250 MG/ML SOLUTION FOR INJECTION",
    "route": "IM",
    "substance": "TESTOSTERONE PHENYLPROPIONATE + TESTOSTERONE PROPIONATE + TESTOSTERONE ISOCAPROATE + TESTOSTERONE DeCANNOATE"
  },
  {
    "form": "CAPSULE",
    "brand": "SUTENT 12.5 MG CAPSULE",
    "route": "ORAL",
    "substance": "SUNITINIB MALATE"
  },
  {
    "form": "CAPSULE",
    "brand": "SUTENT 25 MG CAPSULE",
    "route": "ORAL",
    "substance": "SUNITINIB MALATE"
  },
  {
    "form": "CAPSULE",
    "brand": "SUTENT 50 MG CAPSULE",
    "route": "ORAL",
    "substance": "SUNITINIB MALATE"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "SWINEXAMIC 100 MG/ML SOLUTION FOR INJECTION",
    "route": "IV",
    "substance": "TRANEXAMIC ACID"
  },
  {
    "form": "INHALATION POWDER",
    "brand": "SYMBICORT TURBUHALER 160/4.5 MCG INHALATION POWDER",
    "route": "INHALATION",
    "substance": "BUDESONIDE + FORMOTEROL"
  },
  {
    "form": "INHALATION POWDER",
    "brand": "SYMBICORT TURBUHALER 320/9 MCG INHALATION POWDER",
    "route": "INHALATION",
    "substance": "BUDESONIDE + FORMOTEROL"
  },
  {
    "form": "INHALATION POWDER",
    "brand": "SYMBICORT TURBUHALER 80/4.5 MCG INHALATION POWDER",
    "route": "INHALATION",
    "substance": "BUDESONIDE + FORMOTEROL FUMARATE DIHYDRATE"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "SYNAGIS 100 MG/ML SOLUTION FOR INJECTION",
    "route": "IM",
    "substance": "PALIVIZUMAB"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "SYNAGIS 50 MG/0.5ML SOLUTION FOR INJECTION",
    "route": "IM",
    "substance": "PALIVIZUMAB"
  },
  {
    "form": "POWDER AND SOLVENT FOR SUSPENSION FOR INJECTION",
    "brand": "SYNGRO 20 MG POWDER AND SOLVENT FOR SUSPENSION FOR INJECTION",
    "route": "IM",
    "substance": "OCTREOTIDE"
  },
  {
    "form": "POWDER AND SOLVENT FOR SUSPENSION FOR INJECTION",
    "brand": "SYNGRO 30 MG POWDER AND SOLVENT FOR SUSPENSION FOR INJECTION",
    "route": "IM",
    "substance": "OCTREOTIDE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "SYNJARDY 12.5/1000 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "EMPAGLIFLOZIN + METFORMIN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "SYNJARDY 12.5/850 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "EMPAGLIFLOZIN + METFORMIN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "SYNJARDY 5/1000 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "EMPAGLIFLOZIN + METFORMIN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "SYNJARDY 5/850 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "EMPAGLIFLOZIN + METFORMIN"
  },
  {
    "form": "CONCENTRATE FOR SOLUTION FOR INFUSION/INJECTION",
    "brand": "SYNTOCINON 5 IU/ML CONCENTRATE FOR SOLUTION FOR INFUSION/INJECTION",
    "route": "IV/IM",
    "substance": "OXYTOCIN"
  },
  {
    "form": "EYE DROPS",
    "brand": "SYSTANE ULTRA UD   EYE DROPS",
    "route": "OPHTHALMIC",
    "substance": "HYDROXYPROPYL GUAR 8A 1.6 - 1.9MG + POLYETHYLENE GLYCOL 400 4MG + PROPYLENE GLYCOL 3MG + SORBITOL 14MG + POTASSIUM CHLORIDE 1.2MG + SODIUM CHLORIDE 1MG + BORIC ACID 7MG"
  },
  {
    "form": "ORAL SOLUTION",
    "brand": "SYTOPRIL SUGAR FREE  25 MG/5ML ORAL SOLUTION",
    "route": "ORAL",
    "substance": "CAPTOPRIL"
  },
  {
    "form": "ENTERIC COATED TABLET",
    "brand": "TABIFLEX 50 MG ENTERIC COATED TABLET",
    "route": "ORAL",
    "substance": "DICLOFENAC SODIUM"
  },
  {
    "form": "GEL",
    "brand": "TABIFLEX COOL 1 % GEL",
    "route": "TOPICAL",
    "substance": "DICLOFENAC DIETHYLAMINE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "TABIXA 10 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "MEMANTINE HCL"
  },
  {
    "form": "CAPSULE",
    "brand": "TABOCINE 100 MG CAPSULE",
    "route": "ORAL",
    "substance": "DOXYCYCLINE HYCLATE"
  },
  {
    "form": "NASAL SPRAY",
    "brand": "TABUNEX 0.05 % NASAL SPRAY",
    "route": "NASAL",
    "substance": "MOMETASONE FUROATE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "TABUVAN 160 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "VALSARTAN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "TABUVAN 80 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "VALSARTAN"
  },
  {
    "form": "OINTMENT",
    "brand": "TACROZ 0.03 % W/W OINTMENT",
    "route": "TOPICAL",
    "substance": "TACROLIMUS"
  },
  {
    "form": "OINTMENT",
    "brand": "TACROZ FORTE 0.1 % W/W OINTMENT",
    "route": "TOPICAL",
    "substance": "TACROLIMUS"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "TADALONG 20 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "TADALAFIL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "TADEX 20 20 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "TADALAFIL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "TADEX 5 5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "TADALAFIL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "TAGBRO 90 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "TICAGRELOR"
  },
  {
    "form": "POWDER FOR SOLUTION FOR INFUSION",
    "brand": "TAGIX 50 MG POWDER FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "TIGECYCLINE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "TAGRISSO 40 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "OSIMERTINIB"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "TAGRISSO 80 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "OSIMERTINIB"
  },
  {
    "form": "CAPSULE",
    "brand": "TAKEPRON 15 MG CAPSULE",
    "route": "ORAL",
    "substance": "LANSOPRAZOLE"
  },
  {
    "form": "CAPSULE",
    "brand": "TAKEPRON 30 MG CAPSULE",
    "route": "ORAL",
    "substance": "LANSOPRAZOLE"
  },
  {
    "form": "SOLUTION FOR INJECTION IN PRE-FILLED SYRINGE",
    "brand": "TAKHZYRO 150 MG SOLUTION FOR INJECTION IN PRE-FILLED SYRINGE",
    "route": "SC",
    "substance": "LANADELUMAB"
  },
  {
    "form": "SOLUTION FOR INJECTION IN PRE-FILLED SYRINGE",
    "brand": "TAKHZYRO 300 MG SOLUTION FOR INJECTION IN PRE-FILLED SYRINGE",
    "route": "SC",
    "substance": "LANADELUMAB"
  },
  {
    "form": "SOLUTION FOR INFUSION",
    "brand": "TALERIN 5 MG/ML SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "LEVOFLOXACIN"
  },
  {
    "form": "SOLUTION IN A PRE-FILLED AUTOINJECTOR",
    "brand": "TALTZ 80 MG/ML SOLUTION IN A PRE-FILLED AUTOINJECTOR",
    "route": "SC",
    "substance": "IXEKIZUMAB"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "TALVEY 2 MG/ML SOLUTION FOR INJECTION",
    "route": "SC",
    "substance": "TALQUETAMAB"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "TALVEY 40 MG/ML SOLUTION FOR INJECTION",
    "route": "SC",
    "substance": "TALQUETAMAB"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "TALYNTA 30 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "DAPOXETINE HCL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "TALYNTA 60 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "DAPOXETINE HCL"
  },
  {
    "form": "CAPSULE",
    "brand": "TALZENNA 0.1 MG CAPSULE",
    "route": "ORAL",
    "substance": "TALAZOPARIB TOSYLATE"
  },
  {
    "form": "CAPSULE",
    "brand": "TALZENNA 0.25 MG CAPSULE",
    "route": "ORAL",
    "substance": "TALAZOPARIB"
  },
  {
    "form": "CAPSULE",
    "brand": "TALZENNA 1 MG CAPSULE",
    "route": "ORAL",
    "substance": "TALAZOPARIB"
  },
  {
    "form": "CAPSULE",
    "brand": "TAMIFLU 30 MG CAPSULE",
    "route": "ORAL",
    "substance": "OSELTAMIVIR"
  },
  {
    "form": "CAPSULE",
    "brand": "TAMIFLU 45 MG CAPSULE",
    "route": "ORAL",
    "substance": "OSELTAMIVIR"
  },
  {
    "form": "CAPSULE",
    "brand": "TAMIFLU 75 MG CAPSULE",
    "route": "ORAL",
    "substance": "OSELTAMIVIR"
  },
  {
    "form": "MODIFIED RELEASE CAPSULE",
    "brand": "TAMSUMAC 0.4 0.4 MG MODIFIED RELEASE CAPSULE",
    "route": "ORAL",
    "substance": "TAMSULOSIN HCL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "TANDO 20 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "TADALAFIL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "TANDO 5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "TADALAFIL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "TANGO 20 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "TADALAFIL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "TANGO 5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "TADALAFIL"
  },
  {
    "form": "GEL",
    "brand": "TANTUM 5 % GEL",
    "route": "TOPICAL",
    "substance": "BENZYDAMINE HCL"
  },
  {
    "form": "CREAM",
    "brand": "TANTUM FORTE 5 % CREAM",
    "route": "TOPICAL",
    "substance": "BENZYDAMINE HCL"
  },
  {
    "form": "POWDER FOR VAGINAL SOLUTION",
    "brand": "TANTUM ROSA 0.5 G POWDER FOR VAGINAL SOLUTION",
    "route": "VAGINAL",
    "substance": "BENZYDAMINE HCL"
  },
  {
    "form": "GARGLE/MOUTH WASH",
    "brand": "TANTUM VERDE 0.15 G/100ML GARGLE/MOUTH WASH",
    "route": "ORAL",
    "substance": "BENZYDAMINE HCL"
  },
  {
    "form": "LOZENGES",
    "brand": "TANTUM VERDE P 3 MG LOZENGES",
    "route": "ORAL",
    "substance": "BENZYDAMINE HCL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "TARCEVA 100 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ERLOTINIB"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "TARCEVA 150 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ERLOTINIB"
  },
  {
    "form": "FILM-COATED TABLET",
    "brand": "TARDYFERON 80 MG FILM-COATED TABLET",
    "route": "ORAL",
    "substance": "FERROUS SULFATE"
  },
  {
    "form": "PROLONGED RELEASE TABLET",
    "brand": "TARGINACT 10/5 MG PROLONGED RELEASE TABLET",
    "route": "ORAL",
    "substance": "OXYCODONE HCL + NALOXONE HCL DIHYDRATE"
  },
  {
    "form": "PROLONGED RELEASE TABLET",
    "brand": "TARGINACT 20/10 MG PROLONGED RELEASE TABLET",
    "route": "ORAL",
    "substance": "OXYCODONE HCL + NALOXONE HCL DIHYDRATE"
  },
  {
    "form": "PROLONGED RELEASE TABLET",
    "brand": "TARGINACT 40/20 MG PROLONGED RELEASE TABLET",
    "route": "ORAL",
    "substance": "OXYCODONE HCL + NALOXONE HCL DIHYDRATE"
  },
  {
    "form": "POWDER AND SOLVENT FOR SOLUTION FOR INJECTION/INFUSION",
    "brand": "TARGOCID 200 MG/3ML POWDER AND SOLVENT FOR SOLUTION FOR INJECTION/INFUSION",
    "route": "IV/IM",
    "substance": "TEICOPLANIN"
  },
  {
    "form": "CAPSULE",
    "brand": "TASIGNA 150 MG CAPSULE",
    "route": "ORAL",
    "substance": "NILOTINIB HCL MONOHYDRATE"
  },
  {
    "form": "CAPSULE",
    "brand": "TASIGNA 200 MG CAPSULE",
    "route": "ORAL",
    "substance": "NILOTINIB HCL"
  },
  {
    "form": "CAPSULE",
    "brand": "TASKINE 400 MG CAPSULE",
    "route": "ORAL",
    "substance": "IBUPROFEN"
  },
  {
    "form": "SOLUTION FOR INFUSION",
    "brand": "TAVANIC 5 MG/ML SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "LEVOFLOXACIN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "TAVANIC 500 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "LEVOFLOXACIN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "TAVFLOX 500 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "LEVOFLOXACIN"
  },
  {
    "form": "CONCENTRATE FOR SOLUTION FOR INFUSION",
    "brand": "TAXOTERE 20 MG/ML CONCENTRATE FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "DOCETAXEL"
  },
  {
    "form": "CONCENTRATE FOR SOLUTION FOR INFUSION",
    "brand": "TAXOTERE 80 MG/4ML CONCENTRATE FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "DOCETAXEL"
  },
  {
    "form": "POWDER FOR SOLUTION FOR INFUSION",
    "brand": "TAZOCIN 2.25 G POWDER FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "PIPERACILLIN SODIUM + TAZOBACTAM SODIUM"
  },
  {
    "form": "POWDER FOR SOLUTION FOR INFUSION",
    "brand": "TAZOCIN 4.5 G POWDER FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "PIPERACILLIN SODIUM + TAZOBACTAM SODIUM"
  },
  {
    "form": "POWDER FOR SOLUTION FOR INJECTION",
    "brand": "TAZOLINE 1 G POWDER FOR SOLUTION FOR INJECTION",
    "route": "IV",
    "substance": "CEFAZOLINE SODIUM"
  },
  {
    "form": "EYE DROPS",
    "brand": "TEARS NATURAL 1/3 MG/ML EYE DROPS",
    "route": "OPHTHALMIC",
    "substance": "DEXTRAN 70 + HYDROXYPROPYL METHYLCELLULOSE"
  },
  {
    "form": "CONCENTRATE FOR SOLUTION FOR INFUSION",
    "brand": "TECENTRIQ 1200 MG CONCENTRATE FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "ATEZOLIZUMAB"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "TECENTRIQ 1875 MG/15ML SOLUTION FOR INJECTION",
    "route": "SC",
    "substance": "ATEZOLIZUMAB"
  },
  {
    "form": "CONCENTRATE FOR SOLUTION FOR INFUSION",
    "brand": "TECENTRIQ 840 MG CONCENTRATE FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "ATEZOLIZUMAB"
  },
  {
    "form": "GASTRO RESISTANT CAPSULE",
    "brand": "TECFIDERA 120 MG GASTRO RESISTANT CAPSULE",
    "route": "ORAL",
    "substance": "DIMETHYL FUMARATE"
  },
  {
    "form": "GASTRO RESISTANT CAPSULE",
    "brand": "TECFIDERA 240 MG GASTRO RESISTANT CAPSULE",
    "route": "ORAL",
    "substance": "DIMETHYL FUMARATE"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "TECVAYLI 10 MG/ML SOLUTION FOR INJECTION",
    "route": "SC",
    "substance": "TECLISTAMAB"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "TECVAYLI 90 MG/ML SOLUTION FOR INJECTION",
    "route": "SC",
    "substance": "TECLISTAMAB"
  },
  {
    "form": "SUSPENSION FOR INJECTION",
    "brand": "TEDALIX   SUSPENSION FOR INJECTION",
    "route": "IM",
    "substance": "PURIFIED DIPHTHERIA TOXOID 2 LFU + PURIFIED TETANUS TOXOID 7.5 LFU"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "TEDO 20 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "TADALAFIL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "TEDO 5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "TADALAFIL"
  },
  {
    "form": "POWDER FOR SOLUTION FOR INFUSION",
    "brand": "TEGECEN 50 MG POWDER FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "TIGECYCLINE"
  },
  {
    "form": "ORAL SUSPENSION",
    "brand": "TEGRETOL 100 MG/5ML ORAL SUSPENSION",
    "route": "ORAL",
    "substance": "CARBAMAZEPINE"
  },
  {
    "form": "TABLET",
    "brand": "TEGRETOL 200 MG TABLET",
    "route": "ORAL",
    "substance": "CARBAMAZEPINE"
  },
  {
    "form": "PROLONGED RELEASE TABLET",
    "brand": "TEGRETOL CR 200 MG PROLONGED RELEASE TABLET",
    "route": "ORAL",
    "substance": "CARBAMAZEPINE"
  },
  {
    "form": "PROLONGED RELEASE TABLET",
    "brand": "TEGRETOL CR 400 MG PROLONGED RELEASE TABLET",
    "route": "ORAL",
    "substance": "CARBAMAZEPINE"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "TEKAM 50 MG/ML SOLUTION FOR INJECTION",
    "route": "IV/IM",
    "substance": "KETAMINE HCL"
  },
  {
    "form": "TABLET",
    "brand": "TELASSMO 80/10 MG TABLET",
    "route": "ORAL",
    "substance": "TELMISARTAN + AMLODEPINE BESYLATE"
  },
  {
    "form": "TABLET",
    "brand": "TELASSMO 80/5 MG TABLET",
    "route": "ORAL",
    "substance": "TELMISARTAN + AMLODEPINE BESYLATE"
  },
  {
    "form": "TABLET",
    "brand": "TELCARD 40 MG TABLET",
    "route": "ORAL",
    "substance": "TELMISARTAN"
  },
  {
    "form": "TABLET",
    "brand": "TELCARD 80 MG TABLET",
    "route": "ORAL",
    "substance": "TELMISARTAN"
  },
  {
    "form": "TABLET",
    "brand": "TELDAY 20 20 MG TABLET",
    "route": "ORAL",
    "substance": "TELMISARTAN"
  },
  {
    "form": "TABLET",
    "brand": "TELDAY 40 40 MG TABLET",
    "route": "ORAL",
    "substance": "TELMISARTAN"
  },
  {
    "form": "TABLET",
    "brand": "TELDAY 80 80 MG TABLET",
    "route": "ORAL",
    "substance": "TELMISARTAN"
  },
  {
    "form": "TABLET",
    "brand": "TELFADIN 120 MG TABLET",
    "route": "ORAL",
    "substance": "FEXOFENADINE HCL"
  },
  {
    "form": "TABLET",
    "brand": "TELFADIN 180 MG TABLET",
    "route": "ORAL",
    "substance": "FEXOFENADINE HCL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "TELFAST 120 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "FEXOFENADINE HCL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "TELFAST 180 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "FEXOFENADINE HCL"
  },
  {
    "form": "TABLET",
    "brand": "TELSARTAN AM 40/10 MG TABLET",
    "route": "ORAL",
    "substance": "TELMISARTAN + AMLODEPINE BESYLATE"
  },
  {
    "form": "TABLET",
    "brand": "TELSARTAN AM 80/10 MG TABLET",
    "route": "ORAL",
    "substance": "TELMISARTAN + AMLODEPINE BESYLATE"
  },
  {
    "form": "TABLET",
    "brand": "TELSARTAN AM 80/5 MG TABLET",
    "route": "ORAL",
    "substance": "TELMISARTAN + AMLODEPINE BESYLATE"
  },
  {
    "form": "CAPSULE",
    "brand": "TEMODAL 100 MG CAPSULE",
    "route": "ORAL",
    "substance": "TEMOZOLOMIDE"
  },
  {
    "form": "CAPSULE",
    "brand": "TEMODAL 20 MG CAPSULE",
    "route": "ORAL",
    "substance": "TEMOZOLOMIDE"
  },
  {
    "form": "CAPSULE",
    "brand": "TEMODAL 250 MG CAPSULE",
    "route": "ORAL",
    "substance": "TEMOZOLOMIDE"
  },
  {
    "form": "CAPSULE",
    "brand": "TEMODAL 5 MG CAPSULE",
    "route": "ORAL",
    "substance": "TEMOZOLOMIDE"
  },
  {
    "form": "TABLET",
    "brand": "TENOF-EM 200/300 MG TABLET",
    "route": "ORAL",
    "substance": "EMTRICITABINE + TENOFOVIR DISOPROXIL FUMARATE"
  },
  {
    "form": "TABLET",
    "brand": "TENOL 50 MG TABLET",
    "route": "ORAL",
    "substance": "ATENOLOL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "TENOLOL 100 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ATENOLOL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "TENOLOL 50 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ATENOLOL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "TENORETIC 100/25 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ATENOLOL100MG + CHLORTHALIDONE 25MG"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "TENORMIN 100 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ATENOLOL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "TENORMIN 25 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ATENOLOL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "TENORMIN 50 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ATENOLOL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "TENORYL 10 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "PERINDOPRIL ARGININE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "TENORYL 5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "PERINDOPRIL ARGININE"
  },
  {
    "form": "TABLET",
    "brand": "TENORYL PLUS 10/10 MG TABLET",
    "route": "ORAL",
    "substance": "PERINDOPRIL ARGININE +AMLODIPINE BESYLATE"
  },
  {
    "form": "TABLET",
    "brand": "TENORYL PLUS 10/5 MG TABLET",
    "route": "ORAL",
    "substance": "PERINDOPRIL ARGININE +AMLODIPINE BESYLATE"
  },
  {
    "form": "TABLET",
    "brand": "TENORYL PLUS 5/10 MG TABLET",
    "route": "ORAL",
    "substance": "PERINDOPRIL ARGININE +AMLODIPINE BESYLATE"
  },
  {
    "form": "TABLET",
    "brand": "TENORYL PLUS 5/5 MG TABLET",
    "route": "ORAL",
    "substance": "PERINDOPRIL ARGININE +AMLODIPINE BESYLATE"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "TEPKINLY 4 MG/0.8ML SOLUTION FOR INJECTION",
    "route": "SC",
    "substance": "EPCORITAMAB"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "TEPKINLY 48 MG/0.8ML SOLUTION FOR INJECTION",
    "route": "SC",
    "substance": "EPCORITAMAB"
  },
  {
    "form": "CREAM",
    "brand": "TERFINA 1 % CREAM",
    "route": "TOPICAL",
    "substance": "TERBINAFINE HCL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "TEROPROS 1000 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ABIRATERONE ACETATE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "TEROPROS 500 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ABIRATERONE ACETATE"
  },
  {
    "form": "OINTMENT",
    "brand": "TETRACYCLINE 3 % OINTMENT",
    "route": "TOPICAL",
    "substance": "TETRACYCLINE HCL"
  },
  {
    "form": "SUSPENSION FOR INJECTION",
    "brand": "TETRAXIM   SUSPENSION FOR INJECTION",
    "route": "IM",
    "substance": "DIPHTHERIA TOXOID ≥ 30IU + TETANUS TOXOID ≥40IU + BORDETELLA PERTUSSIS ANTIGENS (PERTUSSIS TOXOID 25MCG & FILAMENTOUS HAEMAGGLUTININ 25MCG) + INACTIVATED POLIOMYELITIS VIRUS (TYPE 1 (MAHONEY) 40DU + TYPE 2 (MEF-1) 8DU + TYPE 3 (SAUKETT) 32DU)"
  },
  {
    "form": "SOLUTION FOR INJECTION IN PRE-FILLED PEN",
    "brand": "TEZSPIRE 210/1.91 MG/ML SOLUTION FOR INJECTION IN PRE-FILLED PEN",
    "route": "SC",
    "substance": "TEZEPELUMAB"
  },
  {
    "form": "CHEWABLE TABLET",
    "brand": "THELMOX 100 MG CHEWABLE TABLET",
    "route": "ORAL",
    "substance": "MEBENDAZOLE"
  },
  {
    "form": "POWDER FOR SOLUTION FOR INJECTION",
    "brand": "THYROGEN 0.9 MG POWDER FOR SOLUTION FOR INJECTION",
    "route": "IM",
    "substance": "THYROTROPIN ALFA"
  },
  {
    "form": "SHAMPOO",
    "brand": "TIC TAC 1 % SHAMPOO",
    "route": "TOPICAL",
    "substance": "PERMETHRIN"
  },
  {
    "form": "NASAL SPRAY",
    "brand": "TICANASE NASAL SPRAY 0.05 MG/ML NASAL SPRAY",
    "route": "NASAL",
    "substance": "FLUTICASONE PROPIONATE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "TICARINO 60 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "TICAGRELOR"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "TICARINO 90 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "TICAGRELOR"
  },
  {
    "form": "ORAL SOLUTION",
    "brand": "TIKATROM 2 MG/5ML ORAL SOLUTION",
    "route": "ORAL",
    "substance": "DEXAMETHASONE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "TINOGYN 500 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "TINIDAZOLE"
  },
  {
    "form": "POWDER AND SOLVENT FOR SEALANT",
    "brand": "TISSEEL LYO   POWDER AND SOLVENT FOR SEALANT",
    "route": "EPILESIONAL",
    "substance": "COMPONENT 1: \nSEALER PROTEIN SOLUTION\nTISSEEL POWDER, RECONSTITUTED IN APROTININ SOLUTION\nACTIVE SUBSTANCES: \nHUMAN FIBRINOGEN (AS CLOTTABLE PROTEIN), LYOPHILIZED, 91 MG/ML\nSYNTHETIC APROTININ 3000 KIU/ML\n\nCOMPONENT 2: \nTHROMBIN SOLUTION\nTHROMBIN POWDER, RECONSTITUTED IN CALCIUM CHLORIDE SOLUTION\nACTIVE SUBSTANCES: \nHUMAN THROMBIN, LYOPHILIZED, 500 IU/ML\nCALCIUM CHLORIDE DIHYDRATE 40 ΜMOL/ML"
  },
  {
    "form": "DISPERSIBLE TABLET",
    "brand": "TIVICAY 5 MG DISPERSIBLE TABLET",
    "route": "ORAL",
    "substance": "DOLUTEGRAVIR"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "TIVICAY 50 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "DOLUTEGRAVIR"
  },
  {
    "form": "NEBULISER SOLUTION",
    "brand": "TOBI 300 MG/5ML NEBULISER SOLUTION",
    "route": "INHALATION",
    "substance": "TOBRAMYCIN"
  },
  {
    "form": "INHALATION POWDER, HARD CAPSULE",
    "brand": "TOBI PODAHALER 28 MG INHALATION POWDER, HARD CAPSULE",
    "route": "INHALATION",
    "substance": "TOBRAMYCIN"
  },
  {
    "form": "EYE DROPS",
    "brand": "TOBRACIN 0.3 % EYE DROPS",
    "route": "OPHTHALMIC",
    "substance": "TOBRAMYCIN"
  },
  {
    "form": "EYE OINTMENT",
    "brand": "TOBRACIN 0.3 % EYE OINTMENT",
    "route": "OPHTHALMIC",
    "substance": "TOBRAMYCIN"
  },
  {
    "form": "EYE OINTMENT",
    "brand": "TOBRADEX 1/3 MG EYE OINTMENT",
    "route": "OPHTHALMIC",
    "substance": "DEXAMETHASONE + TOBRAMYCIN"
  },
  {
    "form": "EYE DROPS",
    "brand": "TOBRADEX 1/3 MG/ML EYE DROPS",
    "route": "OPHTHALMIC",
    "substance": "DEXAMETHASONE + TOBRAMYCIN"
  },
  {
    "form": "EYE OINTMENT",
    "brand": "TOBRASON 0.1/0.3 % EYE OINTMENT",
    "route": "OPHTHALMIC",
    "substance": "DEXAMETHASONE + TOBRAMYCIN"
  },
  {
    "form": "OPHTHALMIC SUSPENSION",
    "brand": "TOBRASON 0.3/0.1 %  OPHTHALMIC SUSPENSION",
    "route": "OPHTHALMIC",
    "substance": "TOBRAMYCIN + DEXAMETHASONE"
  },
  {
    "form": "EYE OINTMENT",
    "brand": "TOBREX 0.3 % EYE OINTMENT",
    "route": "OPHTHALMIC",
    "substance": "TOBRAMYCIN"
  },
  {
    "form": "EYE DROPS",
    "brand": "TOBRIN 0.3 % EYE DROPS",
    "route": "OPHTHALMIC",
    "substance": "TOBRAMYCIN"
  },
  {
    "form": "FILM-COATED TABLET",
    "brand": "TOCITROM 10 MG FILM-COATED TABLET",
    "route": "ORAL",
    "substance": "TOFACITINIB CITRATE"
  },
  {
    "form": "FILM-COATED TABLET",
    "brand": "TOCITROM 5 MG FILM-COATED TABLET",
    "route": "ORAL",
    "substance": "TOFACITINIB CITRATE"
  },
  {
    "form": "NEBULISER SOLUTION",
    "brand": "TOFIBRA 300 MG/5ML NEBULISER SOLUTION",
    "route": "INHALATION",
    "substance": "TOBRAMYCIN"
  },
  {
    "form": "ORODISPERSIBLE TABLET",
    "brand": "TOLANZ ODT 10 MG ORODISPERSIBLE TABLET",
    "route": "ORAL",
    "substance": "OLANZAPINE"
  },
  {
    "form": "ORODISPERSIBLE TABLET",
    "brand": "TOLANZ ODT 5 MG ORODISPERSIBLE TABLET",
    "route": "ORAL",
    "substance": "OLANZAPINE"
  },
  {
    "form": "TABLET",
    "brand": "TOPAMAX 100 MG TABLET",
    "route": "ORAL",
    "substance": "TOPIRAMATE"
  },
  {
    "form": "SPRINKLE CAPSULE",
    "brand": "TOPAMAX 15 MG SPRINKLE CAPSULE",
    "route": "ORAL",
    "substance": "TOPIRAMATE"
  },
  {
    "form": "TABLET",
    "brand": "TOPAMAX 25 MG TABLET",
    "route": "ORAL",
    "substance": "TOPIRAMATE"
  },
  {
    "form": "TABLET",
    "brand": "TOPAMAX 50 MG TABLET",
    "route": "ORAL",
    "substance": "TOPIRAMATE"
  },
  {
    "form": "CREAM",
    "brand": "TOPCET 0.5 % CREAM",
    "route": "TOPICAL",
    "substance": "CETRIMIDE"
  },
  {
    "form": "GEL",
    "brand": "TOPIDIC 2 % GEL",
    "route": "TOPICAL",
    "substance": "FUSIDIC ACID"
  },
  {
    "form": "ENTERIC COATED TABLET",
    "brand": "TOPRAZOLE 40 MG ENTERIC COATED TABLET",
    "route": "ORAL",
    "substance": "PANTOPRAZOLE"
  },
  {
    "form": "POWDER FOR SOLUTION FOR INJECTION",
    "brand": "TOPRAZOLE 40 MG POWDER FOR SOLUTION FOR INJECTION",
    "route": "IV",
    "substance": "PANTOPRAZOLE SODIUM"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "TORICOX 120 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ETORICOXIB"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "TORICOX 60 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ETORICOXIB"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "TORICOX 90 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ETORICOXIB"
  },
  {
    "form": "CAPSULE",
    "brand": "TORITRA 100 100 MG CAPSULE",
    "route": "ORAL",
    "substance": "ITRACONAZOLE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "TORIX 120 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ETORICOXIB"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "TORIX 90 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ETORICOXIB"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "TORLOR-90 90 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "TICAGRELOR"
  },
  {
    "form": "POWDER FOR SOLUTION FOR INJECTION",
    "brand": "TOROCEF-1 1 G POWDER FOR SOLUTION FOR INJECTION",
    "route": "IV/IM",
    "substance": "CEFTRIAXONE SODIUM"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "TORRENTA 90 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "TICAGRELOR"
  },
  {
    "form": "TABLET",
    "brand": "TORVAST 10 10 MG TABLET",
    "route": "ORAL",
    "substance": "ATORVASTATIN CALCIUM"
  },
  {
    "form": "TABLET",
    "brand": "TORVAST 20 20 MG TABLET",
    "route": "ORAL",
    "substance": "ATORVASTATIN CALCIUM"
  },
  {
    "form": "TABLET",
    "brand": "TORVAST 40 40 MG TABLET",
    "route": "ORAL",
    "substance": "ATORVASTATIN CALCIUM"
  },
  {
    "form": "TABLET",
    "brand": "TORVOLOB 5 5 MG TABLET",
    "route": "ORAL",
    "substance": "NEBIVOLOL HYDROCHLORIDE"
  },
  {
    "form": "TABLET",
    "brand": "TORZESIM 10 10/10 MG TABLET",
    "route": "ORAL",
    "substance": "EZETIMIBE + SIMVASTATIN"
  },
  {
    "form": "TABLET",
    "brand": "TORZESIM 20 10/20 MG TABLET",
    "route": "ORAL",
    "substance": "EZETIMIBE + SIMVASTATIN"
  },
  {
    "form": "SOLUTION FOR INJECTION IN PRE-FILLED PEN",
    "brand": "TOUJEO SOLOSTAR 300 U/ML SOLUTION FOR INJECTION IN PRE-FILLED PEN",
    "route": "SC",
    "substance": "INSULIN GLARGINE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "TOZAAR-H 50/12.5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "LOSARTAN POTASSIUM + HYDROCHLOROTHIAZIDE"
  },
  {
    "form": "DELAYED RELEASE CAPSULE",
    "brand": "TQ-ZAL 30 MG DELAYED RELEASE CAPSULE",
    "route": "ORAL",
    "substance": "LANSOPRAZOLE"
  },
  {
    "form": "LOZENGES",
    "brand": "TRACHISAN 1/0.5/1 MG LOZENGES",
    "route": "ORAL",
    "substance": "LIDOCAINE HCL + TYROTHRICIN + CHLORHEXIDINE GLUCONATE"
  },
  {
    "form": "GARGLE/MOUTH WASH",
    "brand": "TRACHISAN SORE THROAT GARGLE 0.1/0.2 G/100ML GARGLE/MOUTH WASH",
    "route": "ORAL",
    "substance": "LIDOCAINE + CHLORHEXIDINE GLUCONATE"
  },
  {
    "form": "DISPERSIBLE TABLET",
    "brand": "TRACLEER  32 MG DISPERSIBLE TABLET",
    "route": "ORAL",
    "substance": "BOSENTAN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "TRACLEER 125 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "BOSENTAN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "TRACLEER 62.5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "BOSENTAN"
  },
  {
    "form": "CAPSULE",
    "brand": "TRACON 100 MG CAPSULE",
    "route": "ORAL",
    "substance": "ITRACONAZOLE"
  },
  {
    "form": "CONCENTRATE FOR SOLUTION FOR INFUSION",
    "brand": "TRACTOBAN 37.5 MG/5ML CONCENTRATE FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "ATOSIBAN ACETATE"
  },
  {
    "form": "CONCENTRATE FOR SOLUTION FOR INFUSION",
    "brand": "TRACTOCILE 7.5 MG/ML CONCENTRATE FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "ATOSIBAN ACETATE"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "TRACTOCILE 7.5 MG/ML SOLUTION FOR INJECTION",
    "route": "IV",
    "substance": "ATOSIBAN ACETATE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "TRAJENTA 5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "LINAGLIPTIN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "TRALIX 5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "LINAGLIPTIN"
  },
  {
    "form": "SOLUTION FOR INJECTION/INFUSION",
    "brand": "TRAMAL 100 MG/2ML SOLUTION FOR INJECTION/INFUSION",
    "route": "IV/IM",
    "substance": "TRAMADOL HCL"
  },
  {
    "form": "CAPSULE",
    "brand": "TRAMAL 50 MG CAPSULE",
    "route": "ORAL",
    "substance": "TRAMADOL HCL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "TRAMAL RETARD 100 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "TRAMADOL HCL"
  },
  {
    "form": "TABLET",
    "brand": "TRANDATE 100 MG TABLET",
    "route": "ORAL",
    "substance": "LABETALOL HCL"
  },
  {
    "form": "EYE DROPS",
    "brand": "TRAVATAN 40 MCG/ML EYE DROPS",
    "route": "OPHTHALMIC",
    "substance": "TRAVOPROST"
  },
  {
    "form": "CREAM",
    "brand": "TRAVOCORT 1/0.1 % CREAM",
    "route": "TOPICAL",
    "substance": "ISOCONAZOLE NITRATE + DIFLUCORTOLONE VALERATE"
  },
  {
    "form": "POWDER FOR CONCENTRATE FOR SOLUTION FOR INFUSION",
    "brand": "TRAZIMERA 150 MG POWDER FOR CONCENTRATE FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "TRASTUZUMAB"
  },
  {
    "form": "POWDER FOR CONCENTRATE FOR SOLUTION FOR INFUSION",
    "brand": "TRAZIMERA 440 MG POWDER FOR CONCENTRATE FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "TRASTUZUMAB"
  },
  {
    "form": "CAPSULE",
    "brand": "TREFLUCAN 150 MG CAPSULE",
    "route": "ORAL",
    "substance": "FLUCONAZOLE"
  },
  {
    "form": "INHALATION POWDER, PRE-DISPENSED",
    "brand": "TRELEGY ELLIPTA 100/62.5/25 MCG INHALATION POWDER, PRE-DISPENSED",
    "route": "INHALATION",
    "substance": "FLUTICASONE FUROATE + UMECLIDINIUM + VILANTEROL"
  },
  {
    "form": "INHALATION POWDER, PRE-DISPENSED",
    "brand": "TRELEGY ELLIPTA 200/62.5/25 MCG INHALATION POWDER, PRE-DISPENSED",
    "route": "INHALATION",
    "substance": "FLUTICASONE FUROATE + UMECLIDINIUM + VILANTEROL"
  },
  {
    "form": "SOLUTION FOR INJECTION IN PRE-FILLED SYRINGE",
    "brand": "TREMFYA 100 MG/ML SOLUTION FOR INJECTION IN PRE-FILLED SYRINGE",
    "route": "SC",
    "substance": "GUSELKUMAB"
  },
  {
    "form": "CONCENTRATE FOR SOLUTION FOR INFUSION",
    "brand": "TREMFYA 200 MG/20ML CONCENTRATE FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "GUSELKUMAB"
  },
  {
    "form": "SOLUTION FOR INJECTION IN PRE-FILLED PEN",
    "brand": "TREMFYA 200 MG/2ML SOLUTION FOR INJECTION IN PRE-FILLED PEN",
    "route": "IV",
    "substance": "GUSELKUMAB"
  },
  {
    "form": "SYRUP",
    "brand": "TREPADIO 10 MG/ML SYRUP",
    "route": "ORAL",
    "substance": "LACOSAMIDE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "TREPADIO 100 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "LACOSAMIDE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "TREPADIO 150 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "LACOSAMIDE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "TREPADIO 200 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "LACOSAMIDE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "TREPADIO 50 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "LACOSAMIDE"
  },
  {
    "form": "SOLUTION FOR INFUSION",
    "brand": "TREPROSTINIL TILLOMED 10 MG/ML SOLUTION FOR INFUSION",
    "route": "IV/SC",
    "substance": "TREPROSTINIL"
  },
  {
    "form": "SOLUTION FOR INFUSION",
    "brand": "TREPROSTINIL TILLOMED 2.5 MG/ML SOLUTION FOR INFUSION",
    "route": "IV/SC",
    "substance": "TREPROSTINIL"
  },
  {
    "form": "SOLUTION FOR INFUSION",
    "brand": "TREPROSTINIL TILLOMED 5 MG/ML SOLUTION FOR INFUSION",
    "route": "IV/SC",
    "substance": "TREPROSTINIL"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "TRESIBA FLEXTOUCH 100 U/ML SOLUTION FOR INJECTION",
    "route": "SC",
    "substance": "INSULIN DEGLUDEC"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "TRESIBA FLEXTOUCH 200 U/ML SOLUTION FOR INJECTION",
    "route": "SC",
    "substance": "INSULIN DEGLUDEC"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "TRESIBA PENFILL 100 U/ML SOLUTION FOR INJECTION",
    "route": "SC",
    "substance": "INSULIN DEGLUDEC"
  },
  {
    "form": "SUSPENSION FOR INJECTION IN PRE-FILLED SYRINGE",
    "brand": "TREVICTA 175 MG SUSPENSION FOR INJECTION IN PRE-FILLED SYRINGE",
    "route": "IM",
    "substance": "PALIPERIDONE"
  },
  {
    "form": "SUSPENSION FOR INJECTION IN PRE-FILLED SYRINGE",
    "brand": "TREVICTA 263 MG SUSPENSION FOR INJECTION IN PRE-FILLED SYRINGE",
    "route": "IM",
    "substance": "PALIPERIDONE"
  },
  {
    "form": "SUSPENSION FOR INJECTION IN PRE-FILLED SYRINGE",
    "brand": "TREVICTA 350 MG SUSPENSION FOR INJECTION IN PRE-FILLED SYRINGE",
    "route": "IM",
    "substance": "PALIPERIDONE"
  },
  {
    "form": "SUSPENSION FOR INJECTION IN PRE-FILLED SYRINGE",
    "brand": "TREVICTA 525 MG SUSPENSION FOR INJECTION IN PRE-FILLED SYRINGE",
    "route": "IM",
    "substance": "PALIPERIDONE"
  },
  {
    "form": "POWDER FOR SOLUTION FOR INJECTION",
    "brand": "TRIAXONE 1 G POWDER FOR SOLUTION FOR INJECTION",
    "route": "IM",
    "substance": "CEFTRIAXONE SODIUM"
  },
  {
    "form": "POWDER FOR SOLUTION FOR INJECTION",
    "brand": "TRIAXONE 1 G POWDER FOR SOLUTION FOR INJECTION",
    "route": "IV",
    "substance": "CEFTRIAXONE SODIUM"
  },
  {
    "form": "POWDER FOR SOLUTION FOR INJECTION",
    "brand": "TRIAXONE 250 MG POWDER FOR SOLUTION FOR INJECTION",
    "route": "IM",
    "substance": "CEFTRIAXONE SODIUM"
  },
  {
    "form": "POWDER FOR SOLUTION FOR INJECTION",
    "brand": "TRIAXONE 250 MG POWDER FOR SOLUTION FOR INJECTION",
    "route": "IV",
    "substance": "CEFTRIAXONE SODIUM"
  },
  {
    "form": "POWDER FOR SOLUTION FOR INJECTION",
    "brand": "TRIAXONE 500 MG POWDER FOR SOLUTION FOR INJECTION",
    "route": "IM",
    "substance": "CEFTRIAXONE SODIUM"
  },
  {
    "form": "POWDER FOR SOLUTION FOR INJECTION",
    "brand": "TRIAXONE 500 MG POWDER FOR SOLUTION FOR INJECTION",
    "route": "IV",
    "substance": "CEFTRIAXONE SODIUM"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "TRIJAN 10 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "TOFACITINIB CITRATE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "TRIJAN 5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "TOFACITINIB CITRATE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "TRILEPTAL 300 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "OXCARBAZEPINE"
  },
  {
    "form": "ORAL SUSPENSION",
    "brand": "TRILEPTAL 60 MG/ML ORAL SUSPENSION",
    "route": "ORAL",
    "substance": "OXCARBAZEPINE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "TRILEPTAL 600 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "OXCARBAZEPINE"
  },
  {
    "form": "PRESSURISED INHALATION, SOLUTION",
    "brand": "TRIMBOW 87/5/9 MCG PRESSURISED INHALATION, SOLUTION",
    "route": "INHALATION",
    "substance": "BECLOMETHASONE DIPROPIONATE + FORMOTEROL FUMARATE DIHYDRATE + GLYCOPYRRONIUM."
  },
  {
    "form": "ORAL SUSPENSION",
    "brand": "TRIMOL 200/40 MG/5ML ORAL SUSPENSION",
    "route": "ORAL",
    "substance": "SULFAMETHOXAZOLE + TRIMETHOPRIM"
  },
  {
    "form": "TABLET",
    "brand": "TRIMOL D.S. 800/160 MG TABLET",
    "route": "ORAL",
    "substance": "SULFAMETHOXAZOLE + TRIMETHOPRIM"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "TRINURON 100/200/0.2 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "THIAMINE NITRATE + PYRIDOXINE HYDROCHLORIDE + CYNOCOBALAMIN"
  },
  {
    "form": "CREAM",
    "brand": "TRIOLITE 0.01/0.05/4 % CREAM",
    "route": "TOPICAL",
    "substance": "FLUOCINOLONE ACETONIDE + TRETINOIN + HYDROQUINONE"
  },
  {
    "form": "INHALATION POWDER, HARD CAPSULE",
    "brand": "TRIOVA 10 MCG INHALATION POWDER, HARD CAPSULE",
    "route": "INHALATION",
    "substance": "TIOTROPIUM BROMIDE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "TRIPLIXAM 10/2.5/10 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "PERINDOPRIL ARGININE + INDAPAMIDE + AMLODIPINE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "TRIPLIXAM 10/2.5/5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "PERINDOPRIL ARGININE + INDAPAMIDE + AMLODIPINE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "TRIPLIXAM 5/1.25/10 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "PERINDOPRIL ARGININE + INDAPAMIDE + AMLODIPINE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "TRIPLIXAM 5/1.25/5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "PERINDOPRIL ARGININE + INDAPAMIDE + AMLODIPINE"
  },
  {
    "form": "SYRUP",
    "brand": "TRIPOFED 1.25/30 MG/5ML SYRUP",
    "route": "ORAL",
    "substance": "TRIPROLIDINE HCL + PSEUDOEPHEDRINE HCL"
  },
  {
    "form": "SYRUP",
    "brand": "TRIPOFED DM 1.25/30/10 MG/5ML SYRUP",
    "route": "ORAL",
    "substance": "TRIPROLIDINE HCL + PSEUDOEPHEDRINE HCL + DEXTROMETHORPHAN HYDROBROMIDE"
  },
  {
    "form": "SYRUP",
    "brand": "TRIPOFED EXPECTORANT 1.25/30/100 MG/5ML SYRUP",
    "route": "ORAL",
    "substance": "TRIPROLIDINE HCL + PSEUDOEPHEDRINE HCL + GUAIFENESIN"
  },
  {
    "form": "SOLUTION FOR INFUSION",
    "brand": "TRISUVA 10 MG/ML SOLUTION FOR INFUSION",
    "route": "IV/SC",
    "substance": "TREPROSTINIL SODIUM"
  },
  {
    "form": "SOLUTION FOR INFUSION",
    "brand": "TRISUVA 5 MG/ML SOLUTION FOR INFUSION",
    "route": "IV/SC",
    "substance": "TREPROSTINIL SODIUM"
  },
  {
    "form": "TABLET",
    "brand": "TRITACE 10 MG TABLET",
    "route": "ORAL",
    "substance": "RAMIPRIL"
  },
  {
    "form": "TABLET",
    "brand": "TRITACE 2.5 MG TABLET",
    "route": "ORAL",
    "substance": "RAMIPRIL"
  },
  {
    "form": "TABLET",
    "brand": "TRITACE 5 MG TABLET",
    "route": "ORAL",
    "substance": "RAMIPRIL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "TRIUMEQ 50/600/300 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "DOLUTEGRAVIR + ABACAVIR + LAMIVUDINE"
  },
  {
    "form": "POWDER FOR CONCENTRATE FOR SOLUTION FOR INFUSION",
    "brand": "TRODELVY 180 MG POWDER FOR CONCENTRATE FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "SACITUZUMAB GOVITECAN"
  },
  {
    "form": "CONCENTRATE FOR SOLUTION FOR INJECTION/INFUSION",
    "brand": "TROPSEN 2.5 MG/ML CONCENTRATE FOR SOLUTION FOR INJECTION/INFUSION",
    "route": "IV",
    "substance": "LEVOSIMENDAN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "TROVAPT 14 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "TERIFLUNOMIDE"
  },
  {
    "form": "SOLUTION FOR INJECTION IN PRE-FILLED PEN",
    "brand": "TRULICITY 0.75 MG SOLUTION FOR INJECTION IN PRE-FILLED PEN",
    "route": "SC",
    "substance": "DULAGLUTIDE"
  },
  {
    "form": "SOLUTION FOR INJECTION IN PRE-FILLED PEN",
    "brand": "TRULICITY 1.5 MG SOLUTION FOR INJECTION IN PRE-FILLED PEN",
    "route": "SC",
    "substance": "DULAGLUTIDE"
  },
  {
    "form": "SOLUTION FOR INJECTION IN PRE-FILLED PEN",
    "brand": "TRULICITY 3 MG SOLUTION FOR INJECTION IN PRE-FILLED PEN",
    "route": "SC",
    "substance": "DULAGLUTIDE"
  },
  {
    "form": "SOLUTION FOR INJECTION IN PRE-FILLED PEN",
    "brand": "TRULICITY 4.5 MG SOLUTION FOR INJECTION IN PRE-FILLED PEN",
    "route": "SC",
    "substance": "DULAGLUTIDE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "TRUQAP 160 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "CAPIVASERTIB"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "TRUQAP 200 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "CAPIVASERTIB"
  },
  {
    "form": "EYE DROPS",
    "brand": "TRUSOPT 2 % EYE DROPS",
    "route": "OPHTHALMIC",
    "substance": "DORZOLAMIDE HCL"
  },
  {
    "form": "CONCENTRATE FOR SOLUTION FOR INFUSION",
    "brand": "TRUXIMA 100 MG/10ML CONCENTRATE FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "RITUXIMAB"
  },
  {
    "form": "CONCENTRATE FOR SOLUTION FOR INFUSION",
    "brand": "TRUXIMA 500 MG/50ML CONCENTRATE FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "RITUXIMAB"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "TRYPTIZOL 10 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "AMITRIPTYLINE HYDROCHLORIDE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "TRYPTIZOL 25 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "AMITRIPTYLINE HYDROCHLORIDE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "TUKYSA 150 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "TUCATINIB"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "TUKYSA 50 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "TUCATINIB"
  },
  {
    "form": "CHEWABLE TABLET",
    "brand": "TUMS EXTRA STRENGTH ASSORTED FRUITS 750 MG CHEWABLE TABLET",
    "route": "ORAL",
    "substance": "CALCIUM CARBONATE"
  },
  {
    "form": "SOLUTION FOR INFUSION",
    "brand": "TUOYI 240 MG/6ML SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "TORPALIMAB"
  },
  {
    "form": "TOPICAL SPRAY",
    "brand": "TURBOSIL 1 % TOPICAL SPRAY",
    "route": "TOPICAL",
    "substance": "TERBINAFINE HCL"
  },
  {
    "form": "TABLET",
    "brand": "TWYNSTA 80/10 MG TABLET",
    "route": "ORAL",
    "substance": "TELMISARTAN + AMLODEPINE BESYLATE"
  },
  {
    "form": "TABLET",
    "brand": "TWYNSTA 80/5 MG TABLET",
    "route": "ORAL",
    "substance": "TELMISARTAN + AMLODEPINE BESYLATE"
  },
  {
    "form": "POWDER FOR SOLUTION FOR INFUSION",
    "brand": "TYGACIL 50 MG POWDER FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "TIGECYCLINE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "TYKERB 250 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "LAPATINIB DITOSYLATE"
  },
  {
    "form": "SUPPOSITORY",
    "brand": "TYLENOL 100 MG SUPPOSITORY",
    "route": "RECTAL",
    "substance": "PARACETAMOL"
  },
  {
    "form": "SUPPOSITORY",
    "brand": "TYLENOL 200 MG SUPPOSITORY",
    "route": "RECTAL",
    "substance": "PARACETAMOL"
  },
  {
    "form": "SUPPOSITORY",
    "brand": "TYLENOL 350 MG SUPPOSITORY",
    "route": "RECTAL",
    "substance": "PARACETAMOL"
  },
  {
    "form": "EYE DROPS",
    "brand": "TYMER 0.3 % EYE DROPS",
    "route": "OPHTHALMIC",
    "substance": "GATIFLOXACIN"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "TYMLOS 2 MG/ML (80MCG/DOSE) SOLUTION FOR INJECTION",
    "route": "SC",
    "substance": "ABALOPARATIDE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "TYRA 20 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "TADALAFIL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "TYRA 5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "TADALAFIL"
  },
  {
    "form": "CUTANEOUS POWDER",
    "brand": "TYROSUR 1 MG/G CUTANEOUS POWDER",
    "route": "TOPICAL",
    "substance": "TYROTHRICIN"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "TYSABRI 150 MG/ML SOLUTION FOR INJECTION",
    "route": "SC",
    "substance": "NATALIZUMAB"
  },
  {
    "form": "CONCENTRATE FOR SOLUTION FOR INFUSION",
    "brand": "TYSABRI 300 MG/15ML CONCENTRATE FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "NATALIZUMAB"
  },
  {
    "form": "TABLET",
    "brand": "UBRELVY 100 MG TABLET",
    "route": "ORAL",
    "substance": "UBROGEPANT"
  },
  {
    "form": "TABLET",
    "brand": "U-CEF 500 MG TABLET",
    "route": "ORAL",
    "substance": "CEFUROXIME AXETIL"
  },
  {
    "form": "SOLUTION FOR INFUSION",
    "brand": "UFEXIL  200 MG/100ML SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "CIPROFLOXACIN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "ULCERAN 20 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "FAMOTIDINE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "ULCERAN 40 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "FAMOTIDINE"
  },
  {
    "form": "GASTRO RESISTANT TABLET",
    "brand": "ULCERBREX 20 MG GASTRO RESISTANT TABLET",
    "route": "ORAL",
    "substance": "RABEPRAZOLE SODIUM"
  },
  {
    "form": "INHALATION POWDER, HARD CAPSULE",
    "brand": "ULTIBRO BREEZHALER 110/50 MCG INHALATION POWDER, HARD CAPSULE",
    "route": "INHALATION",
    "substance": "INDACATEROL + GLYCOPYRRONIUM Bromide"
  },
  {
    "form": "POWDER FOR SOLUTION FOR INFUSION",
    "brand": "ULTIVA 5 MG POWDER FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "REMIFENTANIL HCL"
  },
  {
    "form": "CONCENTRATE FOR SOLUTION FOR INFUSION",
    "brand": "ULTOMIRIS 1100 MG/11ML CONCENTRATE FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "RAVULIZUMAB"
  },
  {
    "form": "CONCENTRATE FOR SOLUTION FOR INFUSION",
    "brand": "ULTOMIRIS 300 MG/3ML CONCENTRATE FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "RAVULIZUMAB"
  },
  {
    "form": "EYE OINTMENT",
    "brand": "ULTRACORTENOL 0.5 % EYE OINTMENT",
    "route": "OPHTHALMIC",
    "substance": "PREDNISOLONE PIVALATE"
  },
  {
    "form": "EYE DROPS",
    "brand": "ULTRACORTENOL 5 MG/ML EYE DROPS",
    "route": "OPHTHALMIC",
    "substance": "PREDNISOLONE ACETATE"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "ULTRAVIST 300 MG/ML SOLUTION FOR INJECTION",
    "route": "IV",
    "substance": "IOPROMIDE"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "ULTRAVIST 370 MG/ML SOLUTION FOR INJECTION",
    "route": "IV",
    "substance": "IOPROMIDE"
  },
  {
    "form": "SOLUTION FOR INFUSION",
    "brand": "UMAN ALBUMIN 200 G/L SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "HUMAN ALBUMIN"
  },
  {
    "form": "GRANULES FOR ORAL SOLUTION",
    "brand": "UNAIRA 3 G GRANULES FOR ORAL SOLUTION",
    "route": "ORAL",
    "substance": "FOSFOMYCIN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "UNICAST 10 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "MONTELUKAST SODIUM"
  },
  {
    "form": "CHEWABLE TABLET",
    "brand": "UNICAST 4 MG CHEWABLE TABLET",
    "route": "ORAL",
    "substance": "MONTELUKAST SODIUM"
  },
  {
    "form": "CHEWABLE TABLET",
    "brand": "UNICAST 5 MG CHEWABLE TABLET",
    "route": "ORAL",
    "substance": "MONTELUKAST SODIUM"
  },
  {
    "form": "SYRUP",
    "brand": "UNIFED 1.25/30 MG/5ML SYRUP",
    "route": "ORAL",
    "substance": "TRIPROLIDINE HCL + PSEUDOEPHEDRINE HCL"
  },
  {
    "form": "SYRUP",
    "brand": "UNIFED DM 1.25/30/10 MG/5ML SYRUP",
    "route": "ORAL",
    "substance": "TRIPROLIDINE HCL + PSEUDOEPHEDRINE HCL + DEXTROMETHORPHAN HYDROBROMIDE"
  },
  {
    "form": "SYRUP",
    "brand": "UNIFED EXPECTORANT 1.25/30/100 MG/5ML SYRUP",
    "route": "ORAL",
    "substance": "TRIPROLIDINE HCL + PSEUDOEPHEDRINE HCL + GUAIFENESIN"
  },
  {
    "form": "SYRUP",
    "brand": "UNIFED EXTRA 1.25/10/7.5/50 MG/5ML SYRUP",
    "route": "ORAL",
    "substance": "TRIPROLIDINE HCL + PSEUDOEPHEDRINE HCL + DEXTROMETORPHAN HBR + GUAIFENESIN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "UNIFLOX 250 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "LEVOFLOXACIN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "UNIFLOX 500 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "LEVOFLOXACIN"
  },
  {
    "form": "TABLET",
    "brand": "UNIGLIT 15 MG TABLET",
    "route": "ORAL",
    "substance": "PIOGLITAZONE HCL"
  },
  {
    "form": "TABLET",
    "brand": "UNIGLIT 30 MG TABLET",
    "route": "ORAL",
    "substance": "PIOGLITAZONE HCL"
  },
  {
    "form": "TABLET",
    "brand": "UNIPROST 4 MG TABLET",
    "route": "ORAL",
    "substance": "DOXAZOSIN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "UNIROX 20 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "PAROXETINE HCL"
  },
  {
    "form": "TABLET",
    "brand": "UNISIA 8/2.5 MG TABLET",
    "route": "ORAL",
    "substance": "CANDESARTAN CILEXETIL + AMLODIPINE BESYLATE"
  },
  {
    "form": "TABLET",
    "brand": "UNISIA 8/5 MG TABLET",
    "route": "ORAL",
    "substance": "CANDESARTAN CILEXETIL + AMLODIPINE BESYLATE"
  },
  {
    "form": "INFUSION OR INJECTION",
    "brand": "UNITREXATE 500 MG/20ML INFUSION OR INJECTION",
    "route": "IV/IM/SC/INTRATHECAL",
    "substance": "METHOTREXATE"
  },
  {
    "form": "SOLUTION FOR INFUSION",
    "brand": "UNIZOL 200 MG/100ML SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "FLUCONAZOLE"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "UPTERA 10 MG/ML  SOLUTION FOR INJECTION",
    "route": "INTRAVITREAL",
    "substance": "RANIBIZUMAB"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "UPTRAVI 1000 MCG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "SELEXIPAG"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "UPTRAVI 1200 MCG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "SELEXIPAG"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "UPTRAVI 1400 MCG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "SELEXIPAG"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "UPTRAVI 1600 MCG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "SELEXIPAG"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "UPTRAVI 200 MCG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "SELEXIPAG"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "UPTRAVI 600 MCG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "SELEXIPAG"
  },
  {
    "form": "GRANULES",
    "brand": "URALYT-U 2.4 G/2.5G GRANULES",
    "route": "ORAL",
    "substance": "POTASSIUM SODIUM HYDROGEN CITRATE"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "UREMIX 20 MG/2ML SOLUTION FOR INJECTION",
    "route": "IV/IM",
    "substance": "FUROSEMIDE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "URILAX 10 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "SOLIFENACIN SUCCINATE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "URILAX 5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "SOLIFENACIN SUCCINATE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "URIOUT 40 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "FEBUXOSTAT"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "URIOUT 80 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "FEBUXOSTAT"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "URISPAS 200 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "FLAVOXATE HCL"
  },
  {
    "form": "EXTENDED RELEASE TABLET",
    "brand": "URITAB XL 10 MG EXTENDED RELEASE TABLET",
    "route": "ORAL",
    "substance": "ALFUZOSIN HCL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "UROLEPH 10 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "SOLIFENACIN SUCCINATE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "UROLEPH 5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "SOLIFENACIN SUCCINATE"
  },
  {
    "form": "CAPSULE",
    "brand": "URO-VAXOM 6 MG CAPSULE",
    "route": "ORAL",
    "substance": "LYOPHILIZED LYSATE OF E.COLI"
  },
  {
    "form": "CAPSULE",
    "brand": "URSODIOL 300 MG CAPSULE",
    "route": "ORAL",
    "substance": "URSODIOL"
  },
  {
    "form": "SOFT GELATIN CAPSULE",
    "brand": "UTROGESTAN 100MG 100 MG SOFT GELATIN CAPSULE",
    "route": "ORAL/VAGINAL",
    "substance": "MICRONIZED PROGESTERONE"
  },
  {
    "form": "SOFT GELATIN CAPSULE",
    "brand": "UTROGESTAN 200 MG 200 MG SOFT GELATIN CAPSULE",
    "route": "ORAL/VAGINAL",
    "substance": "MICRONIZED PROGESTERONE"
  },
  {
    "form": "POWDER FOR SOLUTION FOR INFUSION",
    "brand": "VABOMERE 1/1 G POWDER FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "MEROPENEM TRIHYDRATE + VABORBACTAM"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "VABYSMO 6 MG/0.05ML SOLUTION FOR INJECTION",
    "route": "INTRAVITREAL",
    "substance": "FARICIMAB"
  },
  {
    "form": "SOLUTION FOR INJECTION IN PRE-FILLED SYRINGE",
    "brand": "VABYSMO 6 MG/0.05ML SOLUTION FOR INJECTION IN PRE-FILLED SYRINGE",
    "route": "INTRAVITREAL",
    "substance": "FARICIMAB"
  },
  {
    "form": "TABLET",
    "brand": "VACONTIL 2 MG TABLET",
    "route": "ORAL",
    "substance": "LOPERAMIDE HCL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "VALBIX 15 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "RIVAROXABAN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "VALBIX 20 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "RIVAROXABAN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "VALCYTE 450 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "VALGANCICLOVIR"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "VALDOXAN 25 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "AGOMELATINE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "VALENTINE 160 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "VALSARTAN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "VALENTINE 80 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "VALSARTAN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "VALGOVIR 450 450 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "VALGANCICLOVIR"
  },
  {
    "form": "TABLET",
    "brand": "VALIUM 10 MG TABLET",
    "route": "ORAL",
    "substance": "DIAZEPAM"
  },
  {
    "form": "TABLET",
    "brand": "VALIUM 5 MG TABLET",
    "route": "ORAL",
    "substance": "DIAZEPAM"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "VALSAR-HT 160/12.5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "VALSARTAN + HYDROCHLOROTHIAZIDE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "VALSAR-HT 80/12.5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "VALSARTAN + HYDROCHLOROTHIAZIDE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "VALTREX 500 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "VALACICLOVIR HCL"
  },
  {
    "form": "POWDER FOR SOLUTION FOR INFUSION",
    "brand": "VANCO 500 MG POWDER FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "VANCOMYCIN"
  },
  {
    "form": "POWDER FOR SOLUTION FOR INFUSION",
    "brand": "VANCOLON 0.5 G POWDER FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "VANCOMYCIN"
  },
  {
    "form": "POWDER FOR SOLUTION FOR INFUSION",
    "brand": "VANCOLON 1 G POWDER FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "VANCOMYCIN"
  },
  {
    "form": "POWDER FOR INJECTION",
    "brand": "VANCOMYCIN  500 MG POWDER FOR INJECTION",
    "route": "IV",
    "substance": "VANCOMYCIN HCL"
  },
  {
    "form": "POWDER FOR CONCENTRATE FOR SOLUTION FOR INFUSION",
    "brand": "VANCONEX-CP 1000 MG POWDER FOR CONCENTRATE FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "VANCOMYCIN HCL"
  },
  {
    "form": "POWDER FOR CONCENTRATE FOR SOLUTION FOR INFUSION",
    "brand": "VANCONEX-CP 500 MG POWDER FOR CONCENTRATE FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "VANCOMYCIN HCL"
  },
  {
    "form": "FILM-COATED TABLET",
    "brand": "VANGUARD 160 MG FILM-COATED TABLET",
    "route": "ORAL",
    "substance": "VALSARTAN"
  },
  {
    "form": "FILM-COATED TABLET",
    "brand": "VANGUARD 320 MG FILM-COATED TABLET",
    "route": "ORAL",
    "substance": "VALSARTAN"
  },
  {
    "form": "FILM-COATED TABLET",
    "brand": "VANGUARD 80 MG FILM-COATED TABLET",
    "route": "ORAL",
    "substance": "VALSARTAN"
  },
  {
    "form": "FILM-COATED TABLET",
    "brand": "VANGUARD CCB PLUS 10/160/12.5 MG FILM-COATED TABLET",
    "route": "ORAL",
    "substance": "AMLODIPINE BESYLATE +  VALSARTAN + HYDROCHLOROTHIAZIDE"
  },
  {
    "form": "FILM-COATED TABLET",
    "brand": "VANGUARD CCB PLUS 10/160/25 MG FILM-COATED TABLET",
    "route": "ORAL",
    "substance": "AMLODIPINE BESYLATE +  VALSARTAN + HYDROCHLOROTHIAZIDE"
  },
  {
    "form": "FILM-COATED TABLET",
    "brand": "VANGUARD CCB PLUS 5/160/12.5 MG FILM-COATED TABLET",
    "route": "ORAL",
    "substance": "AMLODIPINE BESYLATE +  VALSARTAN + HYDROCHLOROTHIAZIDE"
  },
  {
    "form": "FILM-COATED TABLET",
    "brand": "VANGUARD CCB PLUS 5/160/25 MG FILM-COATED TABLET",
    "route": "ORAL",
    "substance": "AMLODIPINE BESYLATE +  VALSARTAN + HYDROCHLOROTHIAZIDE"
  },
  {
    "form": "FILM-COATED TABLET",
    "brand": "VANGUARD PLUS 160/12.5 MG FILM-COATED TABLET",
    "route": "ORAL",
    "substance": "VALSARTAN + HYDROCHLOROTHIAZIDE"
  },
  {
    "form": "FILM-COATED TABLET",
    "brand": "VANGUARD PLUS 160/25 MG FILM-COATED TABLET",
    "route": "ORAL",
    "substance": "VALSARTAN + HYDROCHLOROTHIAZIDE"
  },
  {
    "form": "FILM-COATED TABLET",
    "brand": "VANGUARD PLUS 80/12.5 MG FILM-COATED TABLET",
    "route": "ORAL",
    "substance": "VALSARTAN + HYDROCHLOROTHIAZIDE"
  },
  {
    "form": "TABLET",
    "brand": "VANTRA 100 MG TABLET",
    "route": "ORAL",
    "substance": "AVANAFIL"
  },
  {
    "form": "TABLET",
    "brand": "VANTRA 200 MG TABLET",
    "route": "ORAL",
    "substance": "AVANAFIL"
  },
  {
    "form": "TABLET",
    "brand": "VAPRENA 15 MG  TABLET",
    "route": "ORAL",
    "substance": "TOLVAPTAN"
  },
  {
    "form": "TABLET",
    "brand": "VAPRENA 30 MG  TABLET",
    "route": "ORAL",
    "substance": "TOLVAPTAN"
  },
  {
    "form": "SUSPENSION FOR INJECTION",
    "brand": "VAQTA 25 IU/0.5ML SUSPENSION FOR INJECTION",
    "route": "IM",
    "substance": "HEPATITIS A VIRUS VACCINE"
  },
  {
    "form": "SUSPENSION FOR INJECTION",
    "brand": "VAQTA 50 IU/ML SUSPENSION FOR INJECTION",
    "route": "IM",
    "substance": "HEPATITIS A VIRUS VACCINE"
  },
  {
    "form": "POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "brand": "VARILRIX   POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "route": "SC",
    "substance": "LIVE ATTENUATED VARCELLA VIRUS (OKA STRAIN) NLT 2000 PFU/0.5ML"
  },
  {
    "form": "POWDER AND SOLVENT FOR SUSPENSION FOR INJECTION",
    "brand": "VARIVAX 1350 PFU POWDER AND SOLVENT FOR SUSPENSION FOR INJECTION",
    "route": "SC",
    "substance": "LIVE ATTENUATED OKA/MERCK VARICELLA VIRUS"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "VAROXA 15 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "RIVAROXABAN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "VAROXA 20 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "RIVAROXABAN"
  },
  {
    "form": "CAPSULE",
    "brand": "VASCEPA 1 GM CAPSULE",
    "route": "ORAL",
    "substance": "ICOSAPENT ETHYL"
  },
  {
    "form": "TABLET",
    "brand": "VASCODIPINE 10 MG TABLET",
    "route": "ORAL",
    "substance": "AMLODIPINE BESYLATE"
  },
  {
    "form": "TABLET",
    "brand": "VASCODIPINE 5 MG TABLET",
    "route": "ORAL",
    "substance": "AMLODIPINE BESYLATE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "VASCOTEN 100 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ATENOLOL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "VASCOTEN 50 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ATENOLOL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "VASRASTI 200 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "HYDROXYCHLOROQUINE SULFATE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "VASTA 10 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "SIMVASTATIN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "VASTA 20 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "SIMVASTATIN"
  },
  {
    "form": "TABLET",
    "brand": "VASTAREL MR 35 MG TABLET",
    "route": "ORAL",
    "substance": "TRIMETAZIDINE DIHYDROCHLORIDE"
  },
  {
    "form": "SHAMPOO",
    "brand": "VAVO SHAMPOO 2 % W/V SHAMPOO",
    "route": "TOPICAL",
    "substance": "KETOCONAZOLE"
  },
  {
    "form": "SUSPENSION FOR INJECTION",
    "brand": "VAXIGRIP 15 MCG/0.5ML SUSPENSION FOR INJECTION",
    "route": "IM/SC",
    "substance": "INFLUENZA VIRUS A/H1N1 SPLIT VIRION INACTIVATED + INFLUENZA VIRUS A/H3N2 SPLIT VIRION INACTIVATED + INFLUENZA VIRUS B SPLIT VIRION INACTIVATED"
  },
  {
    "form": "SUSPENSION FOR INJECTION",
    "brand": "VAXIGRIP TETRA 15 MCG/0.5ML SUSPENSION FOR INJECTION",
    "route": "IM/SC",
    "substance": "QUADRIVALENT INFLUENZA VACCINE SPLIT VIRION INACTIVATED"
  },
  {
    "form": "SUSPENSION FOR INJECTION IN PRE-FILLED SYRINGE",
    "brand": "VAXNEUVANCE   SUSPENSION FOR INJECTION IN PRE-FILLED SYRINGE",
    "route": "IM",
    "substance": "15 PURIFIED PNEUMOCOCCAL CAPSULAR POLYSACCHARIDES FROM STREPTOCOCCUS PNEUMONIA: 1 DOSE (0.5 ML) CONTAINS 2MCG OF 1, 3,4, 5, 6A,7F, 9V, 14, 18C, 19A, 19F, 22F, 23F, 33F AND 4MCG OF 6B SEROTYPE EACH CONJUGATED TO A CARRIER PROTEIN (CRM197)"
  },
  {
    "form": "FILM-COATED TABLET",
    "brand": "VDIA 50 MG FILM-COATED TABLET",
    "route": "ORAL",
    "substance": "VILDAGLIPTIN"
  },
  {
    "form": "CONCENTRATE FOR SOLUTION FOR INFUSION",
    "brand": "VECTIBIX 20 MG/ML CONCENTRATE FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "PANITUMUMAB"
  },
  {
    "form": "POWDER FOR CONCENTRATE FOR SOLUTION FOR INFUSION",
    "brand": "VEKLURY 100 MG POWDER FOR CONCENTRATE FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "REMDESIVIR"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "VELADRA 100 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "SILDENAFIL CITRATE"
  },
  {
    "form": "POWDER FOR SOLUTION FOR INJECTION",
    "brand": "VELCADE 3.5 MG POWDER FOR SOLUTION FOR INJECTION",
    "route": "IV/SC",
    "substance": "BORTEZOMIB (AS MANNITOL BORONIC ESTER)"
  },
  {
    "form": "POWDER FOR SOLUTION FOR INJECTION",
    "brand": "VELOCE  8 MG POWDER FOR SOLUTION FOR INJECTION",
    "route": "IV/IM",
    "substance": "LORNOXICAM"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "VELOCE 8 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "LORNOXICAM"
  },
  {
    "form": "DELAYED RELEASE TABLET",
    "brand": "VELOZ 20 MG DELAYED RELEASE TABLET",
    "route": "ORAL",
    "substance": "RABEPRAZOLE SODIUM"
  },
  {
    "form": "POWDER FOR SOLUTION FOR INJECTION",
    "brand": "VELOZ 20 MG POWDER FOR SOLUTION FOR INJECTION",
    "route": "IV",
    "substance": "RABEPRAZOLE SODIUM"
  },
  {
    "form": "POWDER FOR SOLUTION FOR INJECTION",
    "brand": "VELZOME 3.5 MG POWDER FOR SOLUTION FOR INJECTION",
    "route": "IV/SC",
    "substance": "BORTEZOMIB (AS MANNITOL BORONIC ESTER)"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "VENCLEXTA 10 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "VENETOCLAX"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "VENCLEXTA 10/50/100 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "VENETOCLAX"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "VENCLEXTA 100 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "VENETOCLAX"
  },
  {
    "form": "EXTENDED RELEASE CAPSULE",
    "brand": "VENEX XR 150 MG EXTENDED RELEASE CAPSULE",
    "route": "ORAL",
    "substance": "VENLAFAXINE HYDROCHLORIDE"
  },
  {
    "form": "EXTENDED RELEASE CAPSULE",
    "brand": "VENEX XR 75 MG EXTENDED RELEASE CAPSULE",
    "route": "ORAL",
    "substance": "VENLAFAXINE HYDROCHLORIDE"
  },
  {
    "form": "TABLET",
    "brand": "VENTOL 2 MG TABLET",
    "route": "ORAL",
    "substance": "SALBUTAMOL SULFATE"
  },
  {
    "form": "SYRUP",
    "brand": "VENTOL 2 MG/5ML SYRUP",
    "route": "ORAL",
    "substance": "SALBUTAMOL SULFATE"
  },
  {
    "form": "TABLET",
    "brand": "VENTOL 4 MG TABLET",
    "route": "ORAL",
    "substance": "SALBUTAMOL SULFATE"
  },
  {
    "form": "SYRUP",
    "brand": "VENTOLIN 2 MG/5ML SYRUP",
    "route": "ORAL",
    "substance": "SALBUTAMOL SULFATE"
  },
  {
    "form": "INHALATION SOLUTION",
    "brand": "VENTOLIN 5 MG/ML INHALATION SOLUTION",
    "route": "INHALATION",
    "substance": "SALBUTAMOL SULFATE"
  },
  {
    "form": "INHALATION POWDER",
    "brand": "VENTOLIN DISKUS 200 MCG INHALATION POWDER",
    "route": "INHALATION",
    "substance": "SALBUTAMOL SULFATE"
  },
  {
    "form": "PRESSURISED INHALATION, SUSPENSION",
    "brand": "VENTOLIN EVOHALER 100 MCG PRESSURISED INHALATION, SUSPENSION",
    "route": "INHALATION",
    "substance": "SALBUTAMOL SULFATE"
  },
  {
    "form": "INHALATION SOLUTION",
    "brand": "VENTOLIN NEBULES 2.5 MG/2.5ML INHALATION SOLUTION",
    "route": "INHALATION",
    "substance": "SALBUTAMOL SULFATE"
  },
  {
    "form": "SOLUTION FOR INJECTION/INFUSION",
    "brand": "VEPAM 5 MG/2ML SOLUTION FOR INJECTION/INFUSION",
    "route": "IV",
    "substance": "VERAPAMIL HCL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "VERINE 135 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "MEBEVERINE HCL"
  },
  {
    "form": "CAPSULE",
    "brand": "VERINE SR 200 MG CAPSULE",
    "route": "ORAL",
    "substance": "MEBEVERINE HCL"
  },
  {
    "form": "EYE DROPS",
    "brand": "VERKAZIA 1 MG/ML EYE DROPS",
    "route": "OPHTHALMIC",
    "substance": "CICLOSPORIN"
  },
  {
    "form": "TABLET",
    "brand": "VERMOX 100 MG TABLET",
    "route": "ORAL",
    "substance": "MEBENDAZOLE"
  },
  {
    "form": "ORAL SUSPENSION",
    "brand": "VERMOX 2 % ORAL SUSPENSION",
    "route": "ORAL",
    "substance": "MEBENDAZOLE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "VEROTEC 16 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "BETAHISTINE DIHYDROCHLORIDE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "VEROTEC 8 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "BETAHISTINE DIHYDROCHLORIDE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "VERQUVO 10 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "VERICIGUAT"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "VERQUVO 2.5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "VERICIGUAT"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "VERQUVO 5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "VERICIGUAT"
  },
  {
    "form": "MEDICATED PLASTER",
    "brand": "VERSATIS 700 MG MEDICATED PLASTER",
    "route": "TOPICAL",
    "substance": "LIDOCAINE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "VERZENIO 100 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ABEMACICLIB"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "VERZENIO 150 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ABEMACICLIB"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "VERZENIO 200 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ABEMACICLIB"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "VERZENIO 50 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ABEMACICLIB"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "VESICARE 10 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "SOLIFENACIN SUCCINATE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "VESICARE 5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "SOLIFENACIN SUCCINATE"
  },
  {
    "form": "EXTENDED RELEASE CAPSULE",
    "brand": "VEXAL XR 150 MG EXTENDED RELEASE CAPSULE",
    "route": "ORAL",
    "substance": "VENLAFAXINE"
  },
  {
    "form": "EXTENDED RELEASE CAPSULE",
    "brand": "VEXAL XR 37.5 MG EXTENDED RELEASE CAPSULE",
    "route": "ORAL",
    "substance": "VENLAFAXINE"
  },
  {
    "form": "EXTENDED RELEASE CAPSULE",
    "brand": "VEXAL XR 75 MG EXTENDED RELEASE CAPSULE",
    "route": "ORAL",
    "substance": "VENLAFAXINE"
  },
  {
    "form": "POWDER FOR SOLUTION FOR INFUSION",
    "brand": "VFEND 10 MG/ML POWDER FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "VORICONAZOLE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "VFEND 200 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "VORICONAZOLE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "VFEND 50 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "VORICONAZOLE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "VIAGRA 100 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "SILDENAFIL CITRATE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "VIAGRA 25 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "SILDENAFIL CITRATE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "VIAGRA 50 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "SILDENAFIL CITRATE"
  },
  {
    "form": "ORODISPERSIBLE FILM",
    "brand": "VIAGRA 50 MG ORODISPERSIBLE FILM",
    "route": "ORAL",
    "substance": "SILDENAFIL CITRATE"
  },
  {
    "form": "ORODISPERSIBLE TABLET",
    "brand": "VIAGRA 50 MG ORODISPERSIBLE TABLET",
    "route": "ORAL",
    "substance": "SILDENAFIL CITRATE"
  },
  {
    "form": "TABLET",
    "brand": "VIBRAMYCIN 100 MG TABLET",
    "route": "ORAL",
    "substance": "DOXYCYCLINE MONOHYDRATE"
  },
  {
    "form": "NASAL DROPS",
    "brand": "VIBROCIL 0.25/2.50 MG/ML NASAL DROPS",
    "route": "NASAL",
    "substance": "DIMETINDENE MALEATE + PHENYLEPHRINE HCL"
  },
  {
    "form": "NASAL SPRAY",
    "brand": "VIBROCIL 0.25/2.50 MG/ML NASAL SPRAY",
    "route": "NASAL",
    "substance": "DIMETINDENE MALEATE + PHENYLEPHRINE HCL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "VICTOR 50 MG  FILM COATED TABLET",
    "route": "ORAL",
    "substance": "SILDENAFIL CITRATE"
  },
  {
    "form": "SOLUTION FOR INJECTION IN PRE-FILLED PEN",
    "brand": "VICTOZA 6 MG/ML SOLUTION FOR INJECTION IN PRE-FILLED PEN",
    "route": "SC",
    "substance": "LIRAGLUTIDE"
  },
  {
    "form": "POWDER FOR SUSPENSION FOR INJECTION",
    "brand": "VIDAZA 100 MG POWDER FOR SUSPENSION FOR INJECTION",
    "route": "SC",
    "substance": "AZACITIDINE"
  },
  {
    "form": "ORAL DROPS",
    "brand": "VIDROP 2800 IU/ML ORAL DROPS",
    "route": "ORAL",
    "substance": "CHOLECALCIFEROL"
  },
  {
    "form": "EYE DROPS",
    "brand": "VIGAMOX 0.5 % W/V EYE DROPS",
    "route": "OPHTHALMIC",
    "substance": "MOXIFLOXACIN"
  },
  {
    "form": "TABLET",
    "brand": "VILACRET 50 MG TABLET",
    "route": "ORAL",
    "substance": "VILDAGLIPTIN"
  },
  {
    "form": "TABLET",
    "brand": "VILDARAM 50 MG TABLET",
    "route": "ORAL",
    "substance": "VILDAGLIPTIN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "VILDASTAT 50 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "VILDAGLIPTIN"
  },
  {
    "form": "TABLET",
    "brand": "VILDUS 50 MG TABLET",
    "route": "ORAL",
    "substance": "VILDAGLIPTIN"
  },
  {
    "form": "TABLET",
    "brand": "VILGLAV 50 50 MG TABLET",
    "route": "ORAL",
    "substance": "VILDAGLIPTIN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "VILGLAV-M 50/1000 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "VILDAGLIPTIN + METFORMIN HCL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "VILGLAV-M 50/850 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "VILDAGLIPTIN + METFORMIN HCL"
  },
  {
    "form": "SOLUTION FOR INFUSION",
    "brand": "VIMPAT 10 MG/ML SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "LACOSAMIDE"
  },
  {
    "form": "SYRUP",
    "brand": "VIMPAT 10 MG/ML SYRUP",
    "route": "ORAL",
    "substance": "LACOSAMIDE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "VIMPAT 100 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "LACOSAMIDE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "VIMPAT 150 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "LACOSAMIDE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "VIMPAT 200 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "LACOSAMIDE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "VIMPAT 50 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "LACOSAMIDE"
  },
  {
    "form": "EAR DROPS",
    "brand": "VIOTIC  10/0.2 MG/ML EAR DROPS",
    "route": "OTIC",
    "substance": "CLIOQUINOL + FLUMETASONE PIVALATE"
  },
  {
    "form": "TABLET",
    "brand": "VIPDOMET 12.5/1000 MG TABLET",
    "route": "ORAL",
    "substance": "ALOGLIPTIN BENZOATE + METFORMIN HCL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "VIPDOMET 12.5/500 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ALOGLIPTIN BENZOATE + METFORMIN HCL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "VIPIDIA 12.5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ALOGLIPTIN BENZOATE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "VIPIDIA 25 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ALOGLIPTIN BENZOATE"
  },
  {
    "form": "CREAM",
    "brand": "VIRODERM 5 % W/W CREAM",
    "route": "TOPICAL",
    "substance": "ACYCLOVIR"
  },
  {
    "form": "CREAM",
    "brand": "VIROL 5 % CREAM",
    "route": "TOPICAL",
    "substance": "ACYCLOVIR"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "VIRONTA 10 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ROSUVASTATIN CALCIUM"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "VIRONTA 20 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ROSUVASTATIN CALCIUM"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "VIRONTA 40 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ROSUVASTATIN CALCIUM"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "VIRONTA 5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ROSUVASTATIN CALCIUM"
  },
  {
    "form": "TABLET",
    "brand": "VIRPES 400 MG TABLET",
    "route": "ORAL",
    "substance": "ACYCLOVIR"
  },
  {
    "form": "TABLET",
    "brand": "VIRUSTAT 200 MG TABLET",
    "route": "ORAL",
    "substance": "ACYCLOVIR"
  },
  {
    "form": "TABLET",
    "brand": "VISANNE 2 MG TABLET",
    "route": "ORAL",
    "substance": "DIENOGEST"
  },
  {
    "form": "SYRUP",
    "brand": "VISCODRIL 14/138 MG/5ML SYRUP",
    "route": "ORAL",
    "substance": "DIPHENHYDRAMINE HCL + AMMONIUM CHLORIDE"
  },
  {
    "form": "SYRUP",
    "brand": "VISCOLEB 3.5 MG/5ML SYRUP",
    "route": "ORAL",
    "substance": "DRIED IVY LEAF EXTRACT"
  },
  {
    "form": "TABLET",
    "brand": "VISCOR 10 MG TABLET",
    "route": "ORAL",
    "substance": "SIMVASTATIN"
  },
  {
    "form": "TABLET",
    "brand": "VISCOR 20 MG TABLET",
    "route": "ORAL",
    "substance": "SIMVASTATIN"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "VISIPAQUE 320 MGI/ML  SOLUTION FOR INJECTION",
    "route": "VARIOUS",
    "substance": "IODIXANOL"
  },
  {
    "form": "CHEWABLE TABLET",
    "brand": "VITAMIN C (JULFAR) 500 MG CHEWABLE TABLET",
    "route": "ORAL",
    "substance": "ASCORBIC ACID"
  },
  {
    "form": "CHEWABLE TABLET",
    "brand": "VITAMIN C 500 MG CHEWABLE TABLET",
    "route": "ORAL",
    "substance": "ASCORBIC ACID + SODIUM ASCORBATE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "VIZIMPRO 15 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "DACOMITINIB"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "VIZIMPRO 30 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "DACOMITINIB"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "VIZIMPRO 45 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "DACOMITINIB"
  },
  {
    "form": "EMULGEL",
    "brand": "VOLDIC 1 % EMULGEL",
    "route": "TOPICAL",
    "substance": "DICLOFENAC DIETHYLAMINE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "VOLDIC-K 50 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "DICLOFENAC POTASSIUM"
  },
  {
    "form": "EMULGEL",
    "brand": "VOLTAREN 1 % EMULGEL",
    "route": "TOPICAL",
    "substance": "DICLOFENAC DIETHYLAMINE"
  },
  {
    "form": "SUPPOSITORY",
    "brand": "VOLTAREN 100 MG SUPPOSITORY",
    "route": "RECTAL",
    "substance": "DICLOFENAC SODIUM"
  },
  {
    "form": "EMULGEL",
    "brand": "VOLTAREN 12 HOURS  2.32 % EMULGEL",
    "route": "TOPICAL",
    "substance": "DICLOFENAC DIETHYLAMINE"
  },
  {
    "form": "SUPPOSITORY",
    "brand": "VOLTAREN 12.5 MG SUPPOSITORY",
    "route": "RECTAL",
    "substance": "DICLOFENAC SODIUM"
  },
  {
    "form": "SUPPOSITORY",
    "brand": "VOLTAREN 25 MG SUPPOSITORY",
    "route": "RECTAL",
    "substance": "DICLOFENAC SODIUM"
  },
  {
    "form": "ENTERIC COATED TABLET",
    "brand": "VOLTAREN 50 MG ENTERIC COATED TABLET",
    "route": "ORAL",
    "substance": "DICLOFENAC SODIUM"
  },
  {
    "form": "SUPPOSITORY",
    "brand": "VOLTAREN 50 MG SUPPOSITORY",
    "route": "RECTAL",
    "substance": "DICLOFENAC SODIUM"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "VOLTAREN 75 MG/3ML SOLUTION FOR INJECTION",
    "route": "IM",
    "substance": "DICLOFENAC SODIUM"
  },
  {
    "form": "CUTANEOUS PATCH",
    "brand": "VOLTAREN PATCH 140 mg CUTANEOUS PATCH",
    "route": "TOPICAL",
    "substance": "DICLOFENAC SODIUM"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "VOLTAREN RETARD 100 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "DICLOFENAC SODIUM"
  },
  {
    "form": "PROLONGED RELEASE TABLET",
    "brand": "VOLTAREN SR 75 MG PROLONGED RELEASE TABLET",
    "route": "ORAL",
    "substance": "DICLOFENAC SODIUM"
  },
  {
    "form": "POWDER FOR ORAL SOLUTION",
    "brand": "VOLTFAST 50 MG POWDER FOR ORAL SOLUTION",
    "route": "ORAL",
    "substance": "DICLOFENAC POTASSIUM"
  },
  {
    "form": "ENTERIC COATED TABLET",
    "brand": "VOLTIC 50 MG ENTERIC COATED TABLET",
    "route": "ORAL",
    "substance": "DICLOFENAC SODIUM"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "VOLTIC 75 MG/3ML SOLUTION FOR INJECTION",
    "route": "IM",
    "substance": "DICLOFENAC SODIUM"
  },
  {
    "form": "DISPERSIBLE TABLET",
    "brand": "VOLTIC-D 50 MG DISPERSIBLE TABLET",
    "route": "ORAL",
    "substance": "DICLOFENAC SODIUM"
  },
  {
    "form": "TABLET",
    "brand": "VOMIKIND 4 MG TABLET",
    "route": "ORAL",
    "substance": "ONDANSETRON HCL"
  },
  {
    "form": "ORAL SOLUTION",
    "brand": "VOMIKIND 4 MG/5ML ORAL SOLUTION",
    "route": "ORAL",
    "substance": "ONDANSETRON HCL"
  },
  {
    "form": "TABLET",
    "brand": "VOMINORE 25/50 MG TABLET",
    "route": "ORAL",
    "substance": "MECLOZINE DIHYDROCHLORIDE + PYRIDOXINE HYDROCHLORIDE"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "VOMIRAN 4 MG/2ML SOLUTION FOR INJECTION",
    "route": "IV/IM",
    "substance": "ONDANSETRON"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "VOMIRAN 8 MG/4ML SOLUTION FOR INJECTION",
    "route": "IV/IM",
    "substance": "ONDANSETRON"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "VOMRAN 2 MG/ML SOLUTION FOR INJECTION",
    "route": "IV/IM",
    "substance": "ONDANSETRON"
  },
  {
    "form": "TABLET",
    "brand": "VOMRAN 4 MG TABLET",
    "route": "ORAL",
    "substance": "ONDANSETRON"
  },
  {
    "form": "TABLET",
    "brand": "VOMRAN 8 MG TABLET",
    "route": "ORAL",
    "substance": "ONDANSETRON"
  },
  {
    "form": "SOLUTION FOR IV INFUSION",
    "brand": "VONAL 10 MG/ML SOLUTION FOR IV INFUSION",
    "route": "IV",
    "substance": "PARACETAMOL"
  },
  {
    "form": "POWDER FOR SOLUTION FOR INFUSION",
    "brand": "VONDEM 500 MG POWDER FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "VANCOMYCIN"
  },
  {
    "form": "POWDER FOR SOLUTION FOR INFUSION",
    "brand": "VORICET 200 MG POWDER FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "VORICONAZOLE"
  },
  {
    "form": "POWDER FOR INJECTION",
    "brand": "VORICONAZOLE 200 MG POWDER FOR INJECTION",
    "route": "IV",
    "substance": "VORICONAZOLE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "VOTRIENT 200 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "PAZOPANIB HCL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "VOTRIENT 400 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "PAZOPANIB HCL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "VOYDEYA 100 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "DANICOPAN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "VOYDEYA 50/100 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "DANICOPAN"
  },
  {
    "form": "POWDER FOR SOLUTION FOR INFUSION",
    "brand": "VPRIV 400 UNITS POWDER FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "VELAGLUCERASE ALFA"
  },
  {
    "form": "EXTENDED RELEASE FILM COATED TABLET",
    "brand": "VULGA XR 105 MG EXTENDED RELEASE FILM COATED TABLET",
    "route": "ORAL",
    "substance": "MINOCYCLINE HCL"
  },
  {
    "form": "EXTENDED RELEASE FILM COATED TABLET",
    "brand": "VULGA XR 55 MG EXTENDED RELEASE FILM COATED TABLET",
    "route": "ORAL",
    "substance": "MINOCYCLINE HCL"
  },
  {
    "form": "EXTENDED RELEASE FILM COATED TABLET",
    "brand": "VULGA XR 80 MG EXTENDED RELEASE FILM COATED TABLET",
    "route": "ORAL",
    "substance": "MINOCYCLINE HCL"
  },
  {
    "form": "SOLUTION FOR INFUSION",
    "brand": "VYALEV 12/240 MG/ML SOLUTION FOR INFUSION",
    "route": "SC",
    "substance": "FOSLEVODOPA + FOSCARBIDOPA"
  },
  {
    "form": "SOFT GELATIN CAPSULE",
    "brand": "VYNDAMAX 61 MG SOFT GELATIN CAPSULE",
    "route": "ORAL",
    "substance": "TAFAMIDIS"
  },
  {
    "form": "OPHTHALMIC SOLUTION",
    "brand": "VYZULTA 0.024 % OPHTHALMIC SOLUTION",
    "route": "OPHTHALMIC",
    "substance": "LATANOPROSTENE BUNOD"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "WAFI 100 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "SILDENAFIL CITRATE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "WAFI 50 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "SILDENAFIL CITRATE"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "WAINUA 45 MG/0.8ML SOLUTION FOR INJECTION",
    "route": "SC",
    "substance": "EPLONTERSEN"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "WATER FOR INJECTION   SOLUTION FOR INJECTION",
    "route": "IV/IM",
    "substance": "WATER FOR INJECTION"
  },
  {
    "form": "SOLVENT FOR PARENTERAL USE",
    "brand": "WATER FOR INJECTION   SOLVENT FOR PARENTERAL USE",
    "route": "IV/IM",
    "substance": "WATER FOR INJECTION"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "WATER FOR INJECTION BP   SOLUTION FOR INJECTION",
    "route": "IV/IM",
    "substance": "WATER FOR INJECTION"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "WATER FOR INJECTION USP   SOLUTION FOR INJECTION",
    "route": "IV/IM",
    "substance": "WATER FOR INJECTION"
  },
  {
    "form": "SOLVENT FOR PARENTERAL USE",
    "brand": "WATER FOR INJECTIONS B. BRAUN   SOLVENT FOR PARENTERAL USE",
    "route": "VARIOUS",
    "substance": "WATER FOR INJECTIONS"
  },
  {
    "form": "IRRIGATION SOLUTION",
    "brand": "WATER FOR IRRIGATION USP   IRRIGATION SOLUTION",
    "route": "TOPICAL",
    "substance": "WATER FOR INJECTION"
  },
  {
    "form": "EAR DROPS",
    "brand": "WAXSOL 0.5 % W/V EAR DROPS",
    "route": "OTIC",
    "substance": "DOCUSATE SODIUM"
  },
  {
    "form": "SOLUTION FOR INJECTION IN PRE-FILLED PEN",
    "brand": "WEGOVY FLEXTOUCH 0.25MG 0.68 MG/ML SOLUTION FOR INJECTION IN PRE-FILLED PEN",
    "route": "SC",
    "substance": "SEMAGLUTIDE"
  },
  {
    "form": "SOLUTION FOR INJECTION IN PRE-FILLED PEN",
    "brand": "WEGOVY FLEXTOUCH 0.5MG 1.34 MG/ML SOLUTION FOR INJECTION IN PRE-FILLED PEN",
    "route": "SC",
    "substance": "SEMAGLUTIDE"
  },
  {
    "form": "SOLUTION FOR INJECTION IN PRE-FILLED PEN",
    "brand": "WEGOVY FLEXTOUCH 1.7MG 2.27 MG/ML SOLUTION FOR INJECTION IN PRE-FILLED PEN",
    "route": "SC",
    "substance": "SEMAGLUTIDE"
  },
  {
    "form": "SOLUTION FOR INJECTION IN PRE-FILLED PEN",
    "brand": "WEGOVY FLEXTOUCH 1MG 1.34 MG/ML SOLUTION FOR INJECTION IN PRE-FILLED PEN",
    "route": "SC",
    "substance": "SEMAGLUTIDE"
  },
  {
    "form": "SOLUTION FOR INJECTION IN PRE-FILLED PEN",
    "brand": "WEGOVY FLEXTOUCH 2.4MG 3.2 MG/ML SOLUTION FOR INJECTION IN PRE-FILLED PEN",
    "route": "SC",
    "substance": "SEMAGLUTIDE"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "WEKASURG 200 MG/2ML SOLUTION FOR INJECTION",
    "route": "IV",
    "substance": "SUGAMMADEX SODIUM"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "WELIREG 40 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "BELZUTIFAN"
  },
  {
    "form": "EXTENDED RELEASE TABLET",
    "brand": "WELLBUTRIN XL 150 MG EXTENDED RELEASE TABLET",
    "route": "ORAL",
    "substance": "BUPROPION HCL"
  },
  {
    "form": "EXTENDED RELEASE TABLET",
    "brand": "WELLBUTRIN XL 300 MG EXTENDED RELEASE TABLET",
    "route": "ORAL",
    "substance": "BUPROPION HCL"
  },
  {
    "form": "ORAL SOLUTION",
    "brand": "WELLDORM ELIXIR 500 MG/5ML ORAL SOLUTION",
    "route": "ORAL",
    "substance": "CHLORAL HYDRATE"
  },
  {
    "form": "ORAL SUSPENSION",
    "brand": "WINEX 100 MG/5ML ORAL SUSPENSION",
    "route": "ORAL",
    "substance": "CEFIXIME"
  },
  {
    "form": "CAPSULE",
    "brand": "WINEX 200 MG CAPSULE",
    "route": "ORAL",
    "substance": "CEFIXIME"
  },
  {
    "form": "CAPSULE",
    "brand": "WINEX 400 MG CAPSULE",
    "route": "ORAL",
    "substance": "CEFIXIME"
  },
  {
    "form": "POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "brand": "WINREVAIR 45 MG POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "route": "SUBCUTANEOUS",
    "substance": "SOTATERCEPT"
  },
  {
    "form": "POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "brand": "WINREVAIR 60 MG POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "route": "SUBCUTANEOUS",
    "substance": "SOTATERCEPT"
  },
  {
    "form": "ORAL SOLUTION",
    "brand": "WOODWARDS GRIPE WATER 0.046/1.050 % W/V ORAL SOLUTION",
    "route": "ORAL",
    "substance": "TERPENELESS DILL SEED OIL + SODIUM BICARBONATE"
  },
  {
    "form": "EYE DROPS",
    "brand": "XALACOM 0.05/5 MG/ML EYE DROPS",
    "route": "OPHTHALMIC",
    "substance": "LATANOPROST + TIMOLOL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "XALAFIL 20 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "TADALAFIL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "XALAFIL 5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "TADALAFIL"
  },
  {
    "form": "EYE DROPS",
    "brand": "XALATAN 50 MCG/ML EYE DROPS",
    "route": "OPHTHALMIC",
    "substance": "LATANOPROST"
  },
  {
    "form": "CAPSULE",
    "brand": "XALKORI 200 MG CAPSULE",
    "route": "ORAL",
    "substance": "CRIZOTINIB"
  },
  {
    "form": "CAPSULE",
    "brand": "XALKORI 250 MG CAPSULE",
    "route": "ORAL",
    "substance": "CRIZOTINIB"
  },
  {
    "form": "TABLET",
    "brand": "XANAX 0.25 MG TABLET",
    "route": "ORAL",
    "substance": "ALPRAZOLAM"
  },
  {
    "form": "TABLET",
    "brand": "XANAX 0.5 MG TABLET",
    "route": "ORAL",
    "substance": "ALPRAZOLAM"
  },
  {
    "form": "TABLET",
    "brand": "XANAX 1 MG TABLET",
    "route": "ORAL",
    "substance": "ALPRAZOLAM"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "XARELTO 10 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "RIVAROXABAN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "XARELTO 15 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "RIVAROXABAN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "XARELTO 20 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "RIVAROXABAN"
  },
  {
    "form": "PROLONGED RELEASE TABLET",
    "brand": "XATRAL XL 10 MG PROLONGED RELEASE TABLET",
    "route": "ORAL",
    "substance": "ALFUZOSIN HCL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "XAVIR 10 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "RIVAROXABAN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "XAVIR 15 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "RIVAROXABAN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "XAVIR 20 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "RIVAROXABAN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "XELJANZ 5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "TOFACITINIB CITRATE"
  },
  {
    "form": "EXTENDED RELEASE TABLET",
    "brand": "XELJANZ XR 11 MG EXTENDED RELEASE TABLET",
    "route": "ORAL",
    "substance": "TOFACITINIB"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "XELORNI  8 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "LORNOXICAM"
  },
  {
    "form": "OINTMENT",
    "brand": "XEMADERM 0.1 % OINTMENT",
    "route": "TOPICAL",
    "substance": "MOMETASONE FUROATE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "XENAKAST 10 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "MONTELUKAST SODIUM"
  },
  {
    "form": "CHEWABLE TABLET",
    "brand": "XENAKAST 4 MG CHEWABLE TABLET",
    "route": "ORAL",
    "substance": "MONTELUKAST SODIUM"
  },
  {
    "form": "CHEWABLE TABLET",
    "brand": "XENAKAST 5 MG CHEWABLE TABLET",
    "route": "ORAL",
    "substance": "MONTELUKAST SODIUM"
  },
  {
    "form": "POWDER FOR SOLUTION FOR INJECTION/INFUSION",
    "brand": "XERACINE 500 MG POWDER FOR SOLUTION FOR INJECTION/INFUSION",
    "route": "IV",
    "substance": "DAPTOMYCIN"
  },
  {
    "form": "CONCENTRATE FOR SOLUTION FOR INFUSION",
    "brand": "XEVUDY 500 MG/8ML CONCENTRATE FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "SOTROVIMAB"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "XFLOX 400 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "MOXIFLOXACIN"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "XGEVA 120 MG SOLUTION FOR INJECTION",
    "route": "SC",
    "substance": "DENOSUMAB"
  },
  {
    "form": "TABLET",
    "brand": "XIGDUO XR 10/1000 MG TABLET",
    "route": "ORAL",
    "substance": "DAPAGLIFLOZIN + METFORMIN HCL"
  },
  {
    "form": "TABLET",
    "brand": "XIGDUO XR 10/500 MG TABLET",
    "route": "ORAL",
    "substance": "DAPAGLIFLOZIN + METFORMIN HCL"
  },
  {
    "form": "TABLET",
    "brand": "XIGDUO XR 5/1000 MG TABLET",
    "route": "ORAL",
    "substance": "DAPAGLIFLOZIN + METFORMIN HCL"
  },
  {
    "form": "TABLET",
    "brand": "XIGDUO XR 5/500 MG TABLET",
    "route": "ORAL",
    "substance": "DAPAGLIFLOZIN + METFORMIN HCL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "XIGLIF 10 10 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "DAPAGLIFLOZIN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "XIGLIF 5 5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "DAPAGLIFLOZIN"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "XIMLUCI 10 MG/ML SOLUTION FOR INJECTION",
    "route": "INTRAVITREAL",
    "substance": "RANIBIZUMAB"
  },
  {
    "form": "TABLET",
    "brand": "XITROL 10 MG TABLET",
    "route": "ORAL",
    "substance": "EZETIMIBE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "XOFLUZA 20 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "BALOXAVIR MARBOXIL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "XOFLUZA 40 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "BALOXAVIR MARBOXIL"
  },
  {
    "form": "POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "brand": "XOLAIR 150 MG POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "route": "SC",
    "substance": "OMALIZUMAB"
  },
  {
    "form": "SOLUTION FOR INJECTION IN PRE-FILLED SYRINGE",
    "brand": "XOLAIR 150 MG/ML SOLUTION FOR INJECTION IN PRE-FILLED SYRINGE",
    "route": "SC",
    "substance": "OMALIZUMAB"
  },
  {
    "form": "SOLUTION FOR INJECTION IN PRE-FILLED SYRINGE",
    "brand": "XOLAIR 75 MG/0.5ML SOLUTION FOR INJECTION IN PRE-FILLED SYRINGE",
    "route": "SC",
    "substance": "OMALIZUMAB"
  },
  {
    "form": "EYE DROPS SOLUTION",
    "brand": "XOLAMOL  20/5 MG/ML EYE DROPS SOLUTION",
    "route": "OPHTHALMIC",
    "substance": "DORZOLAMIDE HYDROCHLORIDE + TIMOLOL MALEATE"
  },
  {
    "form": "OPTHALMIC SOLUTION",
    "brand": "XOLAMOL UD   2/0.5 % OPTHALMIC SOLUTION",
    "route": "OPTHALMIC",
    "substance": "DORZOLAMIDE HYDROCHLORIDE + TIMOLOL MALEATE"
  },
  {
    "form": "GASTRO RESISTANT TABLET",
    "brand": "XONVEA 10/10 MG GASTRO RESISTANT TABLET",
    "route": "ORAL",
    "substance": "DOXYLAMINE SUCCINATE + PYRIDOXINE HYDROCHLORIDE"
  },
  {
    "form": "GASTRO RESISTANT TABLET",
    "brand": "XONVEA 20/20 MG GASTRO RESISTANT TABLET",
    "route": "ORAL",
    "substance": "DOXYLAMINE SUCCINATE + PYRIDOXINE HYDROCHLORIDE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "XORIMAX 500 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "CEFUROXIME AXETIL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "X-PERT 20 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "VARDENAFIL"
  },
  {
    "form": "ORODISPERSIBLE TABLET",
    "brand": "X-PERT D 10 MG ORODISPERSIBLE TABLET",
    "route": "ORAL",
    "substance": "VARDENAFIL"
  },
  {
    "form": "CAPSULE",
    "brand": "XTANDI 40 MG CAPSULE",
    "route": "ORAL",
    "substance": "ENZALUTAMIDE"
  },
  {
    "form": "SOLUTION FOR INJECTION IN PRE-FILLED PEN",
    "brand": "XULTOPHY   SOLUTION FOR INJECTION IN PRE-FILLED PEN",
    "route": "SC",
    "substance": "INSULIN DEGLUDEC 100U/ML + LIRAGLUTIDE 3.6MG/ML"
  },
  {
    "form": "CUTANEOUS SPRAY",
    "brand": "XYLOCAINE 10 % CUTANEOUS SPRAY",
    "route": "TOPICAL",
    "substance": "LIDOCAINE"
  },
  {
    "form": "GEL",
    "brand": "XYLOCAINE 2 % GEL",
    "route": "TOPICAL",
    "substance": "LIDOCAINE HCL"
  },
  {
    "form": "CREAM",
    "brand": "XYLOCREAM 2.5+2.5 % CREAM",
    "route": "TOPICAL",
    "substance": "LIDOCAINE + PRILOCAINE"
  },
  {
    "form": "NASAL DROPS",
    "brand": "XYLOMET 0.05 % NASAL DROPS",
    "route": "NASAL",
    "substance": "XYLOMETAZOLINE HCL"
  },
  {
    "form": "NASAL DROPS",
    "brand": "XYLOMET 0.1 % NASAL DROPS",
    "route": "NASAL",
    "substance": "XYLOMETAZOLINE HCL"
  },
  {
    "form": "POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "brand": "XYNTHA 1000 IU POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "route": "IV",
    "substance": "MOROCTOCOG ALFA"
  },
  {
    "form": "POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "brand": "XYNTHA 2000 IU POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "route": "IV",
    "substance": "MOROCTOCOG ALFA"
  },
  {
    "form": "POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "brand": "XYNTHA 250 IU POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "route": "IV",
    "substance": "MOROCTOCOG ALFA"
  },
  {
    "form": "POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "brand": "XYNTHA 500 IU POWDER AND SOLVENT FOR SOLUTION FOR INJECTION",
    "route": "IV",
    "substance": "MOROCTOCOG ALFA"
  },
  {
    "form": "CAPSULE",
    "brand": "XYRA-150 150 MG CAPSULE",
    "route": "ORAL",
    "substance": "PREGABALIN"
  },
  {
    "form": "CAPSULE",
    "brand": "XYRA-300 300 MG CAPSULE",
    "route": "ORAL",
    "substance": "PREGABALIN"
  },
  {
    "form": "CAPSULE",
    "brand": "XYRA-75 75 MG CAPSULE",
    "route": "ORAL",
    "substance": "PREGABALIN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "XYRIO 20 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "TADALAFIL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "XYRIO 5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "TADALAFIL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "XYZAL 5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "LEVOCETIRIZINE DIHYDROCHLORIDE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "YASMIN 3/0.03 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "DROSPIRENONE + ETHINYLESTRADIOL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "YAZ 3/0.02 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "DROSPIRENONE + ETHINYLESTRADIOL"
  },
  {
    "form": "VAGINAL SUPPOSITORY",
    "brand": "YENLIP 100 MG VAGINAL SUPPOSITORY",
    "route": "VAGINAL",
    "substance": "CLINDAMYCIN PHOSPHATE"
  },
  {
    "form": "CONCENTRATE FOR SOLUTION FOR INFUSION",
    "brand": "YERVOY 50 MG/10ML CONCENTRATE FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "IPILIMUMAB"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "YESAFILI 40 MG/ML SOLUTION FOR INJECTION",
    "route": "INTRAVITREAL",
    "substance": "AFLIBERCEPT"
  },
  {
    "form": "POWDER FOR CONCENTRATE FOR SOLUTION FOR INFUSION",
    "brand": "YONDELIS 1 MG POWDER FOR CONCENTRATE FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "TRABECTEDIN"
  },
  {
    "form": "SOLUTION FOR INJECTION IN PRE-FILLED PEN",
    "brand": "YUFLYMA 40 MG/0.4ML SOLUTION FOR INJECTION IN PRE-FILLED PEN",
    "route": "SC",
    "substance": "ADALIMUMAB"
  },
  {
    "form": "ORAL SUSPENSION",
    "brand": "ZACCO 10 MG/5ML ORAL SUSPENSION",
    "route": "ORAL",
    "substance": "CLOBAZAM"
  },
  {
    "form": "ORAL SUSPENSION",
    "brand": "ZACCO 5 MG/5ML ORAL SUSPENSION",
    "route": "ORAL",
    "substance": "CLOBAZAM"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "ZAEER 20 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "TADALAFIL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "ZAEER 5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "TADALAFIL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "ZAHRA 3/0.03 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "DROSPIRENONE + ETHINYLESTRADIOL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "ZAMUR 250 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "CEFUROXIME AXETIL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "ZAMUR 500 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "CEFUROXIME AXETIL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "ZAPAFLO 10 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "DAPAGLIFLOZIN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "ZAPAFLO 5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "DAPAGLIFLOZIN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "ZARLAN 10 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "RIVAROXABAN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "ZARLAN 15 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "RIVAROXABAN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "ZARLAN 20 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "RIVAROXABAN"
  },
  {
    "form": "SOLUTION FOR INJECTION OR INFUSION IN PRE-FILLED SYRINGE",
    "brand": "ZARZIO 30 MU/0.5ML SOLUTION FOR INJECTION OR INFUSION IN PRE-FILLED SYRINGE",
    "route": "IV/SC",
    "substance": "FILGRASTIM"
  },
  {
    "form": "SOLUTION FOR INJECTION OR INFUSION IN PRE-FILLED SYRINGE",
    "brand": "ZARZIO 48 MU/0.5ML SOLUTION FOR INJECTION OR INFUSION IN PRE-FILLED SYRINGE",
    "route": "IV/SC",
    "substance": "FILGRASTIM"
  },
  {
    "form": "POWDER FOR CONCENTRATE FOR SOLUTION FOR INFUSION",
    "brand": "ZAVICEFTA 2/0.5 G POWDER FOR CONCENTRATE FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "CEFTAZIDIME + AVIBACTAM"
  },
  {
    "form": "TABLET",
    "brand": "ZED 100 MG TABLET",
    "route": "ORAL",
    "substance": "SILDENAFIL CITRATE"
  },
  {
    "form": "TABLET",
    "brand": "ZED 50 MG TABLET",
    "route": "ORAL",
    "substance": "SILDENAFIL CITRATE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "ZEJULA 100 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "NIRAPARIB"
  },
  {
    "form": "CAPSULE",
    "brand": "ZELDOX 20 MG CAPSULE",
    "route": "ORAL",
    "substance": "ZIPRASIDONE HCL"
  },
  {
    "form": "POWDER FOR SOLUTION FOR INJECTION",
    "brand": "ZELDOX 20 MG/ML POWDER FOR SOLUTION FOR INJECTION",
    "route": "IM",
    "substance": "ZIPRASIDONE"
  },
  {
    "form": "CAPSULE",
    "brand": "ZELDOX 40 MG CAPSULE",
    "route": "ORAL",
    "substance": "ZIPRASIDONE HCL"
  },
  {
    "form": "CAPSULE",
    "brand": "ZELDOX 60 MG CAPSULE",
    "route": "ORAL",
    "substance": "ZIPRASIDONE HCL"
  },
  {
    "form": "CAPSULE",
    "brand": "ZELDOX 80 MG CAPSULE",
    "route": "ORAL",
    "substance": "ZIPRASIDONE HCL"
  },
  {
    "form": "STERILE LYOPHILISED POWDER FOR INJECTION",
    "brand": "ZELMAFIL 60 MG STERILE LYOPHILISED POWDER FOR INJECTION",
    "route": "IV",
    "substance": "CARFILZOMIB"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "ZEMENTA  10 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "MEMANTINE HYDROCHLORIDE"
  },
  {
    "form": "CAPSULE",
    "brand": "ZEMPLAR 1 MCG CAPSULE",
    "route": "ORAL",
    "substance": "PARICALCITOL"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "ZEMPLAR 5 MCG/ML SOLUTION FOR INJECTION",
    "route": "IV",
    "substance": "PARICALCITOL"
  },
  {
    "form": "SOLUTION FOR INFUSION",
    "brand": "ZENALB 20 % SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "HUMAN ALBUMIN"
  },
  {
    "form": "SOLUTION FOR INFUSION",
    "brand": "ZENALB 4.5 % SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "HUMAN ALBUMIN"
  },
  {
    "form": "SOLUTION FOR INFUSION",
    "brand": "ZENIX  2 MG/ML SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "LINEZOLID"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "ZENIX 600 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "LINEZOLID"
  },
  {
    "form": "ORAL SUSPENSION",
    "brand": "ZENON 250 MG/5ML ORAL SUSPENSION",
    "route": "ORAL",
    "substance": "CEFUROXIME AXETIL"
  },
  {
    "form": "ORAL SUSPENSION",
    "brand": "ZENTEL 2 % ORAL SUSPENSION",
    "route": "ORAL",
    "substance": "ALBENDAZOLE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "ZENTEL 400 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ALBENDAZOLE"
  },
  {
    "form": "POWDER FOR CONCENTRATE FOR SOLUTION FOR INFUSION",
    "brand": "ZERBAXA 1/0.5 G POWDER FOR CONCENTRATE FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "CEFTOLOZANE + TAZOBACTAM"
  },
  {
    "form": "GRANULES FOR ORAL SUSPENSION",
    "brand": "ZERSA 100 MG/5ML GRANULES FOR ORAL SUSPENSION",
    "route": "ORAL",
    "substance": "LINEZOLID"
  },
  {
    "form": "SOLUTION FOR INFUSION",
    "brand": "ZERSA 2 MG/ML SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "LINEZOLID"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "ZERSA 600 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "LINEZOLID"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "ZERTAZINE 10 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "CETIRIZINE HCL"
  },
  {
    "form": "TABLET",
    "brand": "ZESTRIL 10 MG TABLET",
    "route": "ORAL",
    "substance": "LISINOPRIL"
  },
  {
    "form": "TABLET",
    "brand": "ZESTRIL 20 MG TABLET",
    "route": "ORAL",
    "substance": "LISINOPRIL"
  },
  {
    "form": "TABLET",
    "brand": "ZESTRIL 5 MG TABLET",
    "route": "ORAL",
    "substance": "LISINOPRIL"
  },
  {
    "form": "CREAM",
    "brand": "ZETA 2 % CREAM",
    "route": "TOPICAL",
    "substance": "FUSIDIC ACID"
  },
  {
    "form": "OINTMENT",
    "brand": "ZETA 2 % OINTMENT",
    "route": "TOPICAL",
    "substance": "SODIUM FUSIDATE"
  },
  {
    "form": "CREAM",
    "brand": "ZETA-CORT 0.1/2 % W/W CREAM",
    "route": "TOPICAL",
    "substance": "BETAMETHASONE VALERATE + FUSIDIC ACID"
  },
  {
    "form": "SOLUTION FOR INFUSION",
    "brand": "ZETALID 2 MG/ML SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "LINEZOLID"
  },
  {
    "form": "TABLET",
    "brand": "ZETEX 10 MG TABLET",
    "route": "ORAL",
    "substance": "EZETIMIBE"
  },
  {
    "form": "TABLET",
    "brand": "ZETMOL 10 MG TABLET",
    "route": "ORAL",
    "substance": "EZETIMIBE"
  },
  {
    "form": "CAPSULE",
    "brand": "ZETRON 250 MG CAPSULE",
    "route": "ORAL",
    "substance": "AZITHROMYCIN"
  },
  {
    "form": "POWDER FOR CONCENTRATE FOR SOLUTION FOR INFUSION",
    "brand": "ZEVTERA 500 MG POWDER FOR CONCENTRATE FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "CEFTOBIPROLE MEDOCARIL SODIUM"
  },
  {
    "form": "POWDER FOR SOLUTION FOR INJECTION",
    "brand": "ZIDIME 1 G POWDER FOR SOLUTION FOR INJECTION",
    "route": "IV/IM",
    "substance": "CEFTAZIDIME"
  },
  {
    "form": "CONCENTRATE FOR SOLUTION FOR INFUSION",
    "brand": "ZIDRONIC 4 MG/5ML CONCENTRATE FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "ZOLEDRONIC ACID"
  },
  {
    "form": "SOLUTION FOR INJECTION IN PRE-FILLED SYRINGE",
    "brand": "ZIEXTENZO 6 MG/0.6ML SOLUTION FOR INJECTION IN PRE-FILLED SYRINGE",
    "route": "SC",
    "substance": "PEGFILGRASTIM"
  },
  {
    "form": "ORAL DISINTEGRATION STRIPS",
    "brand": "ZIMAGRA ODS 50 50 MG ORAL DISINTEGRATION STRIPS",
    "route": "ORAL",
    "substance": "SILDENAFIL CITRATE"
  },
  {
    "form": "POWDER FOR ORAL SUSPENSION",
    "brand": "ZIMAX 200 MG/5ML POWDER FOR ORAL SUSPENSION",
    "route": "ORAL",
    "substance": "AZITHROMYCIN"
  },
  {
    "form": "CAPSULE",
    "brand": "ZIMAX 250 MG CAPSULE",
    "route": "ORAL",
    "substance": "AZITHROMYCIN"
  },
  {
    "form": "POWDER FOR ORAL SUSPENSION",
    "brand": "ZIMAX 300 MG/7.5ML POWDER FOR ORAL SUSPENSION",
    "route": "ORAL",
    "substance": "AZITHROMYCIN"
  },
  {
    "form": "ORAL DISINTEGRATION STRIPS",
    "brand": "ZIMFIL ODS 10 10 MG ORAL DISINTEGRATION STRIPS",
    "route": "ORAL",
    "substance": "TADALAFIL"
  },
  {
    "form": "ORAL DISINTEGRATION STRIPS",
    "brand": "ZIMFIL ODS 20 20 MG ORAL DISINTEGRATION STRIPS",
    "route": "ORAL",
    "substance": "TADALAFIL"
  },
  {
    "form": "POWDER FOR SOLUTION FOR INJECTION",
    "brand": "ZINACEF 750 MG POWDER FOR SOLUTION FOR INJECTION",
    "route": "IV/IM",
    "substance": "CEFUROXIME SODIUM"
  },
  {
    "form": "POWDER FOR CONCENTRATE FOR SOLUTION FOR INFUSION",
    "brand": "ZINFORO 600 MG POWDER FOR CONCENTRATE FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "CEFTAROLINE FOSAMIL"
  },
  {
    "form": "ORAL SUSPENSION",
    "brand": "ZINNAT 125 MG/5ML ORAL SUSPENSION",
    "route": "ORAL",
    "substance": "CEFUROXIME AXETIL"
  },
  {
    "form": "TABLET",
    "brand": "ZINNAT 250 MG TABLET",
    "route": "ORAL",
    "substance": "CEFUROXIME AXETIL"
  },
  {
    "form": "GRANULES FOR ORAL SUSPENSION",
    "brand": "ZINNAT 250 MG/5ML GRANULES FOR ORAL SUSPENSION",
    "route": "ORAL",
    "substance": "CEFUROXIME AXETIL"
  },
  {
    "form": "TABLET",
    "brand": "ZINNAT 500 MG TABLET",
    "route": "ORAL",
    "substance": "CEFUROXIME AXETIL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "ZINOXIMOR 250 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "CEFUROXIME AXETIL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "ZINOXIMOR 500 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "CEFUROXIME AXETIL"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "ZIQUIN 500 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "LEVOFLOXACIN HEMIHYDRATE"
  },
  {
    "form": "CONCENTRATE FOR SOLUTION FOR INFUSION",
    "brand": "ZIRABEV 100 MG/4ML CONCENTRATE FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "BEVACIZUMAB"
  },
  {
    "form": "CONCENTRATE FOR SOLUTION FOR INFUSION",
    "brand": "ZIRABEV 400 MG/16ML CONCENTRATE FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "BEVACIZUMAB"
  },
  {
    "form": "FILM-COATED TABLET",
    "brand": "ZITHRIN 500 MG  FILM-COATED TABLET",
    "route": "ORAL",
    "substance": "AZITHROMYCIN"
  },
  {
    "form": "POWDER FOR ORAL SUSPENSION",
    "brand": "ZITHROMAX 200 MG/5ML POWDER FOR ORAL SUSPENSION",
    "route": "ORAL",
    "substance": "AZITHROMYCIN"
  },
  {
    "form": "CAPSULE",
    "brand": "ZITHROMAX 250 MG CAPSULE",
    "route": "ORAL",
    "substance": "AZITHROMYCIN"
  },
  {
    "form": "POWDER FOR ORAL SUSPENSION",
    "brand": "ZITHROMAX 300 MG/7.5ML POWDER FOR ORAL SUSPENSION",
    "route": "ORAL",
    "substance": "AZITHROMYCIN"
  },
  {
    "form": "POWDER FOR ORAL SUSPENSION",
    "brand": "ZITHROMAX 400 MG/10ML POWDER FOR ORAL SUSPENSION",
    "route": "ORAL",
    "substance": "AZITHROMYCIN"
  },
  {
    "form": "POWDER FOR SOLUTION FOR INJECTION",
    "brand": "ZITHROMAX 500 MG POWDER FOR SOLUTION FOR INJECTION",
    "route": "IV",
    "substance": "AZITHROMYCIN"
  },
  {
    "form": "CAPSULE",
    "brand": "ZITHROVA 250 MG CAPSULE",
    "route": "ORAL",
    "substance": "AZITHROMYCIN"
  },
  {
    "form": "ORAL SUSPENSION",
    "brand": "ZOCIN 200 MG/5ML ORAL SUSPENSION",
    "route": "ORAL",
    "substance": "AZITHROMYCIN"
  },
  {
    "form": "CAPSULE",
    "brand": "ZOCIN 250 MG CAPSULE",
    "route": "ORAL",
    "substance": "AZITHROMYCIN"
  },
  {
    "form": "ORAL SUSPENSION",
    "brand": "ZOCIN 300 MG/7.5ML ORAL SUSPENSION",
    "route": "ORAL",
    "substance": "AZITHROMYCIN"
  },
  {
    "form": "TABLET",
    "brand": "ZOCOR 10 MG TABLET",
    "route": "ORAL",
    "substance": "SIMVASTATIN"
  },
  {
    "form": "TABLET",
    "brand": "ZOCOR 20 MG TABLET",
    "route": "ORAL",
    "substance": "SIMVASTATIN"
  },
  {
    "form": "TABLET",
    "brand": "ZOCOR 40 MG TABLET",
    "route": "ORAL",
    "substance": "SIMVASTATIN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "ZODINEX 600 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "LINEZOLID"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "ZOFRAN 4 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ONDANSETRON"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "ZOFRAN 4 MG/2ML SOLUTION FOR INJECTION",
    "route": "IV/IM",
    "substance": "ONDANSETRON"
  },
  {
    "form": "SYRUP",
    "brand": "ZOFRAN 4 MG/5ML SYRUP",
    "route": "ORAL",
    "substance": "ONDANSETRON"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "ZOFRAN 8 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "ONDANSETRON"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "ZOFRAN 8 MG/4ML SOLUTION FOR INJECTION",
    "route": "IV/IM",
    "substance": "ONDANSETRON"
  },
  {
    "form": "ORAL LYOPHILISATE",
    "brand": "ZOFRAN MELT 4 MG ORAL LYOPHILISATE",
    "route": "ORAL",
    "substance": "ONDANSETRON"
  },
  {
    "form": "ORAL LYOPHILISATE",
    "brand": "ZOFRAN MELT 8 MG ORAL LYOPHILISATE",
    "route": "ORAL",
    "substance": "ONDANSETRON"
  },
  {
    "form": "IMPLANT",
    "brand": "ZOLADEX DEPOT 3.6 MG IMPLANT",
    "route": "SC",
    "substance": "GOSERELIN ACETATE"
  },
  {
    "form": "IMPLANT",
    "brand": "ZOLADEX LA DEPOT 10.8 MG IMPLANT",
    "route": "SC",
    "substance": "GOSERELIN ACETATE"
  },
  {
    "form": "SOLUTION FOR INFUSION",
    "brand": "ZOLGENSMA 2 X 10¹³ VECTOR GENOMES/ML SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "ONASEMNOGENE ABEPARVOVEC"
  },
  {
    "form": "TABLET",
    "brand": "ZOLINDA 10 MG TABLET",
    "route": "ORAL",
    "substance": "ARIPIPRAZOLE"
  },
  {
    "form": "TABLET",
    "brand": "ZOLINDA 15 MG TABLET",
    "route": "ORAL",
    "substance": "ARIPIPRAZOLE"
  },
  {
    "form": "TABLET",
    "brand": "ZOLINDA 5 MG TABLET",
    "route": "ORAL",
    "substance": "ARIPIPRAZOLE"
  },
  {
    "form": "ORAL SOLUTION",
    "brand": "ZOLIX 0.5 MG/ML ORAL SOLUTION",
    "route": "ORAL",
    "substance": "LEVOCETIRIZINE DIHYDROCHLORIDE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "ZOLIX 5 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "LEVOCETIRIZINE DIHYDROCHLORIDE"
  },
  {
    "form": "TABLET",
    "brand": "ZOLOFT 50 MG TABLET",
    "route": "ORAL",
    "substance": "SERTRALINE HCL"
  },
  {
    "form": "GASTRO RESISTANT TABLET",
    "brand": "ZOLPAN 20 MG GASTRO RESISTANT TABLET",
    "route": "ORAL",
    "substance": "PANTOPRAZOLE SODIUM SESQUIHYDRATE"
  },
  {
    "form": "GASTRO RESISTANT TABLET",
    "brand": "ZOLPAN 40 MG GASTRO RESISTANT TABLET",
    "route": "ORAL",
    "substance": "PANTOPRAZOLE SODIUM SESQUIHYDRATE"
  },
  {
    "form": "LYOPHILIZED POWDER FOR INJECTION",
    "brand": "ZOLPAN 40 MG LYOPHILIZED POWDER FOR INJECTION",
    "route": "IV",
    "substance": "PANTOPRAZOLE SODIUM"
  },
  {
    "form": "CONCENTRATE FOR SOLUTION FOR INFUSION",
    "brand": "ZOMETA 4 MG/5ML CONCENTRATE FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "ZOLEDRONIC ACID"
  },
  {
    "form": "SOLUTION FOR INJECTION",
    "brand": "ZOPHRALEN 8 MG/4ML SOLUTION FOR INJECTION",
    "route": "IV/IM",
    "substance": "ONDANSETRON"
  },
  {
    "form": "ORAL SUSPENSION",
    "brand": "ZORENYA 20 MG/ML ORAL SUSPENSION",
    "route": "ORAL",
    "substance": "QUETIAPINE"
  },
  {
    "form": "GASTRO RESISTANT TABLET",
    "brand": "ZOVANTA 20 MG GASTRO RESISTANT TABLET",
    "route": "ORAL",
    "substance": "PANTOPRAZOLE"
  },
  {
    "form": "GASTRO RESISTANT TABLET",
    "brand": "ZOVANTA 40 MG GASTRO RESISTANT TABLET",
    "route": "ORAL",
    "substance": "PANTOPRAZOLE"
  },
  {
    "form": "TABLET",
    "brand": "ZOVIRAX 200 MG TABLET",
    "route": "ORAL",
    "substance": "ACYCLOVIR"
  },
  {
    "form": "ORAL SUSPENSION",
    "brand": "ZOVIRAX 200 MG/5ML ORAL SUSPENSION",
    "route": "ORAL",
    "substance": "ACYCLOVIR"
  },
  {
    "form": "POWDER FOR SOLUTION FOR INFUSION",
    "brand": "ZOVIRAX 250 MG POWDER FOR SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "ACYCLOVIR"
  },
  {
    "form": "CREAM",
    "brand": "ZOVIRAX 5 % W/W CREAM",
    "route": "TOPICAL",
    "substance": "ACYCLOVIR"
  },
  {
    "form": "TABLET",
    "brand": "ZYGREL 75 MG TABLET",
    "route": "ORAL",
    "substance": "CLOPIDOGREL"
  },
  {
    "form": "OPHTHALMIC SUSPENSION",
    "brand": "ZYLET 0.5/0.3 % OPHTHALMIC SUSPENSION",
    "route": "OPHTHALMIC",
    "substance": "LOTEPREDNOL ETABONATE + TOBRAMYCIN"
  },
  {
    "form": "SYRUP",
    "brand": "ZYLONE 15 MG/5ML SYRUP",
    "route": "ORAL",
    "substance": "PREDNISOLONE (AS SODIUM PHOSPHATE)"
  },
  {
    "form": "SYRUP",
    "brand": "ZYLONE 5 MG/5ML SYRUP",
    "route": "ORAL",
    "substance": "PREDNISOLONE (AS SODIUM PHOSPHATE)"
  },
  {
    "form": "TABLET",
    "brand": "ZYLORIC 100 MG TABLET",
    "route": "ORAL",
    "substance": "ALLOPURINOL"
  },
  {
    "form": "TABLET",
    "brand": "ZYLORIC 300 MG TABLET",
    "route": "ORAL",
    "substance": "ALLOPURINOL"
  },
  {
    "form": "EYE DROPS",
    "brand": "ZYMAXID 0.5 % EYE DROPS",
    "route": "OPHTHALMIC",
    "substance": "GATIFLOXACIN"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "ZYNOSTAT-40 40 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "FEBUXOSTAT"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "ZYNOSTAT-80 80 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "FEBUXOSTAT"
  },
  {
    "form": "OINTMENT",
    "brand": "ZYNOVATE 0.1 % OINTMENT",
    "route": "TOPICAL",
    "substance": "MOMETASONE FUROATE"
  },
  {
    "form": "OINTMENT",
    "brand": "ZYNOVATE 0.1 % W/W OINTMENT",
    "route": "TOPICAL",
    "substance": "MOMETASONE FUROATE"
  },
  {
    "form": "CREAM",
    "brand": "ZYNOVATE 0.1 %W/W CREAM",
    "route": "TOPICAL",
    "substance": "MOMETASONE FUROATE"
  },
  {
    "form": "CREAM",
    "brand": "ZYNOVATE-M 0.1/2 % W/W CREAM",
    "route": "TOPICAL",
    "substance": "MOMETASONE FUROATE + MICONAZOLE NITRATE"
  },
  {
    "form": "TABLET",
    "brand": "ZYPREXA 10 MG TABLET",
    "route": "ORAL",
    "substance": "OLANZAPINE"
  },
  {
    "form": "TABLET",
    "brand": "ZYPREXA 5 MG TABLET",
    "route": "ORAL",
    "substance": "OLANZAPINE"
  },
  {
    "form": "ORODISPERSIBLE TABLET",
    "brand": "ZYPREXA VELOTAB 10 MG ORODISPERSIBLE TABLET",
    "route": "ORAL",
    "substance": "OLANZAPINE"
  },
  {
    "form": "ORODISPERSIBLE TABLET",
    "brand": "ZYPREXA VELOTAB 5 MG ORODISPERSIBLE TABLET",
    "route": "ORAL",
    "substance": "OLANZAPINE"
  },
  {
    "form": "TABLET",
    "brand": "ZYROSA 10 10 MG TABLET",
    "route": "ORAL",
    "substance": "ROSUVASTATIN CALCIUM"
  },
  {
    "form": "TABLET",
    "brand": "ZYROSA 20 20 MG TABLET",
    "route": "ORAL",
    "substance": "ROSUVASTATIN CALCIUM"
  },
  {
    "form": "ORAL SOLUTION",
    "brand": "ZYRTEC 1 MG/ML ORAL SOLUTION",
    "route": "ORAL",
    "substance": "CETIRIZINE DIHYDROCHLORIDE"
  },
  {
    "form": "FILM COATED TABLET",
    "brand": "ZYRTEC 10 MG FILM COATED TABLET",
    "route": "ORAL",
    "substance": "CETIRIZINE DIHYDROCHLORIDE"
  },
  {
    "form": "ORAL DROPS",
    "brand": "ZYRTEC 10 MG/ML ORAL DROPS",
    "route": "ORAL",
    "substance": "CETIRIZINE DIHYDROCHLORIDE"
  },
  {
    "form": "PROLONGED RELEASE TABLET",
    "brand": "ZYRTEC PLUS 5/120 MG PROLONGED RELEASE TABLET",
    "route": "ORAL",
    "substance": "CETIRIZINE DIHYDROCHLORIDE + PSEUDOEPHEDRINE HCL"
  },
  {
    "form": "CREAM",
    "brand": "ZYTAN 0.1 %W/W CREAM",
    "route": "TOPICAL",
    "substance": "METHYLPREDNISOLONE ACEPONATE"
  },
  {
    "form": "OINTMENT",
    "brand": "ZYTAN 0.1 %W/W OINTMENT",
    "route": "TOPICAL",
    "substance": "METHYLPREDNISOLONE ACEPONATE"
  },
  {
    "form": "TABLET",
    "brand": "ZYTIGA 250 MG TABLET",
    "route": "ORAL",
    "substance": "ABIRATERONE ACETATE"
  },
  {
    "form": "SOLUTION FOR INFUSION",
    "brand": "ZYVOX 2 MG/ML SOLUTION FOR INFUSION",
    "route": "IV",
    "substance": "LINEZOLID"
  },
  {
    "form": "TABLET",
    "brand": "ZYVOX 600 MG TABLET",
    "route": "ORAL",
    "substance": "LINEZOLID"
  }
];


/* ====================================== */
/* DOM */
/* ====================================== */

const productContainer =
document.getElementById("productContainer");

const searchInput =
document.getElementById("searchInput");

const formFilter =
document.getElementById("formFilter");

const speedControl =
document.getElementById("speedControl");

const playAllBtn =
document.getElementById("playAllBtn");

const stopAudioBtn =
document.getElementById("stopAudioBtn");

const weakProductsBtn =
document.getElementById("weakProductsBtn");

const allProductsBtn =
document.getElementById("allProductsBtn");

const resetBtn =
document.getElementById("resetBtn");

const totalProducts =
document.getElementById("totalProducts");

const masteredCount =
document.getElementById("masteredCount");

const difficultCount =
document.getElementById("difficultCount");

const questionBox =
document.getElementById("questionBox");

const optionsBox =
document.getElementById("optionsBox");

const scoreBox =
document.getElementById("scoreBox");

const testSection =
document.getElementById("testSection");


/* ====================================== */
/* VARIABLES */
/* ====================================== */

let currentAnswer = "";

let currentTestType = "";

let score = 0;

let stopPlayback = false;


/* ====================================== */
/* INITIALIZE */
/* ====================================== */

renderProducts(products);

populateForms();

updateStats();


/* ====================================== */
/* RENDER PRODUCTS */
/* ====================================== */

function renderProducts(data){

  productContainer.innerHTML = "";

  if(data.length === 0){

    productContainer.innerHTML =
    "<h2>No products found</h2>";

    return;
  }

  data.forEach(product => {

    const card =
    document.createElement("div");

    card.className = "product-card";

    const memory =
    localStorage.getItem(product.brand);

    if(memory === "easy"){

      card.classList.add("mastered");

    }

    if(memory === "hard"){

      card.classList.add("difficult");

    }

    card.innerHTML = `

      <h2>${product.brand}</h2>

      <p>
        <strong>Active Substance:</strong>
        <br>
        ${product.substance}
      </p>

      <p>
        <strong>Route:</strong>
        <br>
        ${product.route}
      </p>

      <p>
        <strong>Form:</strong>
        <br>
        ${product.form}
      </p>

      <div class="card-buttons">

        <button
          class="audio-btn"
          onclick="playAudio(
            '${product.brand}',
            '${product.substance}',
            '${product.route}',
            '${product.form}'
          )"
        >
          🔊 Audio
        </button>

        <button
          class="easy-btn"
          onclick="markProduct(
            '${product.brand}',
            'easy'
          )"
        >
          ⭐ Easy
        </button>

        <button
          class="hard-btn"
          onclick="markProduct(
            '${product.brand}',
            'hard'
          )"
        >
          🔥 Hard
        </button>

      </div>

    `;

    productContainer.appendChild(card);

  });

}


/* ====================================== */
/* POPULATE FILTER */
/* ====================================== */

function populateForms(){

  const forms =
  [...new Set(products.map(p => p.form))];

  forms.forEach(form => {

    const option =
    document.createElement("option");

    option.value = form;

    option.innerText = form;

    formFilter.appendChild(option);

  });

}


/* ====================================== */
/* SEARCH + FILTER */
/* ====================================== */

function filterProducts(){

  const search =
  searchInput.value.toLowerCase();

  const form =
  formFilter.value;

  const filtered =
  products.filter(product => {

    const matchesSearch =

      product.brand
      .toLowerCase()
      .includes(search)

      ||

      product.substance
      .toLowerCase()
      .includes(search)

      ||

      product.route
      .toLowerCase()
      .includes(search);

    const matchesForm =

      form === "all"

      ||

      product.form === form;

    return (
      matchesSearch &&
      matchesForm
    );

  });

  renderProducts(filtered);

}

searchInput.addEventListener(
  "input",
  filterProducts
);

formFilter.addEventListener(
  "change",
  filterProducts
);


/* ====================================== */
/* AUDIO */
/* ====================================== */

function speak(text,speed){

  return new Promise(resolve => {

    const utterance =
    new SpeechSynthesisUtterance(text);

    utterance.lang = "en-US";

    utterance.rate = speed;

    utterance.onend = resolve;

    speechSynthesis.speak(utterance);

  });

}

async function playAudio(

  brand,

  substance,

  route,

  form

){

  speechSynthesis.cancel();

  const speed =
  parseFloat(speedControl.value);

  await speak(brand,speed);

  await speak(substance,speed);

  await speak(route,speed);

  await speak(form,speed);

}


/* ====================================== */
/* PLAY ALL */
/* ====================================== */

playAllBtn.addEventListener(
  "click",
  async () => {

    stopPlayback = false;

    for(const product of products){

      if(stopPlayback) break;

      await playAudio(

        product.brand,

        product.substance,

        product.route,

        product.form

      );

    }

  }
);


/* ====================================== */
/* STOP AUDIO */
/* ====================================== */

stopAudioBtn.addEventListener(
  "click",
  () => {

    stopPlayback = true;

    speechSynthesis.cancel();

  }
);


/* ====================================== */
/* MEMORY */
/* ====================================== */

function markProduct(brand,level){

  localStorage.setItem(brand,level);

  renderProducts(products);

  updateStats();

}


/* ====================================== */
/* STATS */
/* ====================================== */

function updateStats(){

  let easy = 0;

  let hard = 0;

  products.forEach(product => {

    const state =
    localStorage.getItem(product.brand);

    if(state === "easy") easy++;

    if(state === "hard") hard++;

  });

  totalProducts.innerText =
  products.length;

  masteredCount.innerText =
  easy;

  difficultCount.innerText =
  hard;

}


/* ====================================== */
/* WEAK PRODUCTS */
/* ====================================== */

weakProductsBtn.addEventListener(
  "click",
  () => {

    const weak =
    products.filter(product =>

      localStorage.getItem(product.brand)
      === "hard"

    );

    renderProducts(weak);

  }
);


/* ====================================== */
/* ALL PRODUCTS */
/* ====================================== */

allProductsBtn.addEventListener(
  "click",
  () => {

    renderProducts(products);

  }
);


/* ====================================== */
/* RESET */
/* ====================================== */

resetBtn.addEventListener(
  "click",
  () => {

    localStorage.clear();

    renderProducts(products);

    updateStats();

  }
);


/* ====================================== */
/* OPEN TEST */
/* ====================================== */

document
.getElementById("testBankBtn")

.addEventListener(
  "click",
  () => {

    testSection.classList.remove("hidden");

    window.scrollTo({

      top:document.body.scrollHeight,

      behavior:"smooth"

    });

  }
);


/* ====================================== */
/* START TEST */
/* ====================================== */

function startTest(type){

  currentTestType = type;

  score = 0;

  nextQuestion();

}


/* ====================================== */
/* NEXT QUESTION */
/* ====================================== */

function nextQuestion(){

  const randomProduct =

  products[
    Math.floor(
      Math.random() * products.length
    )
  ];

  let question = "";

  let answer = "";

  let pool = [];


  if(currentTestType === "brand-substance"){

    question = randomProduct.brand;

    answer = randomProduct.substance;

    pool =
    [...new Set(products.map(p => p.substance))];

  }


  if(currentTestType === "substance-brand"){

    question = randomProduct.substance;

    answer = randomProduct.brand;

    pool =
    [...new Set(products.map(p => p.brand))];

  }


  if(currentTestType === "brand-route"){

    question = randomProduct.brand;

    answer = randomProduct.route;

    pool =
    [...new Set(products.map(p => p.route))];

  }


  if(currentTestType === "brand-form"){

    question = randomProduct.brand;

    answer = randomProduct.form;

    pool =
    [...new Set(products.map(p => p.form))];

  }

  currentAnswer = answer;

  questionBox.innerHTML = question;

  pool =
  pool.filter(item => item !== answer);

  pool.sort(() => Math.random() - 0.5);

  const options = [
    answer,
    ...pool.slice(0,3)
  ];

  options.sort(() => Math.random() - 0.5);

  optionsBox.innerHTML = "";

  options.forEach(option => {

    const button =
    document.createElement("button");

    button.className = "option-btn";

    button.innerText = option;

    button.onclick = () =>
    checkAnswer(option,button);

    optionsBox.appendChild(button);

  });

}


/* ====================================== */
/* CHECK ANSWER */
/* ====================================== */

function checkAnswer(option,button){

  const buttons =
  document.querySelectorAll(".option-btn");

  buttons.forEach(btn => {

    btn.disabled = true;

    if(btn.innerText === currentAnswer){

      btn.classList.add("correct");

    }

  });

  if(option !== currentAnswer){

    button.classList.add("wrong");

  }

  else{

    score++;

  }

  scoreBox.innerText =
  `Score: ${score}`;

  setTimeout(() => {

    nextQuestion();

  },1200);

}