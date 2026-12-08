import os
D=os.path.dirname(os.path.abspath(__file__))
P=lambda f: os.path.join(D,f)
rd=lambda f: open(P(f),encoding='utf-8').read()
h=rd('shell.html')
order=['content.js','app.js','content2.js','bank_pro.js','bank_gen.js','gens2.js','game_core.js','levels_a.js','levels_b.js','schema.js','game_ui.js','app3.js','save.js']
extra=[f for f in ['plan.js','labs.js','labs2.js','e2.js','ecrits.js','plus.js','fun.js','units_p1.js','units_p2.js','units_p34.js','units_gen1.js','units_gen2.js','units_gen3.js','units_more.js','units_e.js','units_domo.js','gen_more1.js','gen_more2.js','gen_more3.js','illus.js','analogies.js','briefs.js','materiel1.js','materiel2.js','materiel3.js','extra1.js','extra2.js','extra3.js','extra4.js','extra_inj.js','micro.js','learn.js','lexique2.js','bases.js','illus2.js','bilan.js','cas.js','knx.js','scen.js','equip.js','net.js','epreuves2.js','metier.js','devices.js','design.js','bac.js','frise.js','genplay.js','ecrits2.js','fiche.js','sess.js','place.js','photo.js','week.js','annales.js','conf.js','depan.js','fil.js','pfmp.js','feyn.js','audio.js','hubs2.js','annales2.js','disp.js','inscr.js','ui2.js','local_llm.js','bts_core.js','bts_gen.js','bts_fed.js','bts_elt.js','bts.js'] if os.path.exists(P(f))]
js=rd('vendor_jspdf.js')+'\n'+'\n'.join(rd(f) for f in order+extra)+"\nbuildTabs(); nav('home');\n"
open(P('index.html'),'w',encoding='utf-8').write(h.replace('/*CONTENT*/','').replace('/*APP*/',js))
print('OK : index.html construit,', len(js)//1024, 'Ko,', len(order+extra), 'fichiers')
