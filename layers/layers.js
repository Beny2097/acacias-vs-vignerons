var wms_layers = [];


        var lyr_ortho20cm_0 = new ol.layer.Tile({
            'title': 'ortho20cm',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://data.geopf.fr/wmts?SERVICE=WMTS&REQUEST=GetTile&VERSION=1.0.0&LAYER=HR.ORTHOIMAGERY.ORTHOPHOTOS&STYLE=normal&TILEMATRIXSET=PM&FORMAT=image/jpeg&TILEMATRIX={z}&TILEROW={y}&TILECOL={x}'
            })
        });
var format_vignes_1 = new ol.format.GeoJSON();
var features_vignes_1 = format_vignes_1.readFeatures(json_vignes_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_vignes_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_vignes_1.addFeatures(features_vignes_1);
var lyr_vignes_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_vignes_1, 
                style: style_vignes_1,
                popuplayertitle: 'vignes',
                interactive: false,
                title: '<img src="styles/legend/vignes_1.png" /> vignes'
            });
var format_massifdacacia_2 = new ol.format.GeoJSON();
var features_massifdacacia_2 = format_massifdacacia_2.readFeatures(json_massifdacacia_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_massifdacacia_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_massifdacacia_2.addFeatures(features_massifdacacia_2);
var lyr_massifdacacia_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_massifdacacia_2, 
                style: style_massifdacacia_2,
                popuplayertitle: 'massif d\' acacia',
                interactive: true,
    title: 'massif d\' acacia<br />\
    <img src="styles/legend/massifdacacia_2_0.png" /> 2014<br />\
    <img src="styles/legend/massifdacacia_2_1.png" /> 2026<br />' });
var format_progressionpossibledesmassifsdacacias_3 = new ol.format.GeoJSON();
var features_progressionpossibledesmassifsdacacias_3 = format_progressionpossibledesmassifsdacacias_3.readFeatures(json_progressionpossibledesmassifsdacacias_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_progressionpossibledesmassifsdacacias_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_progressionpossibledesmassifsdacacias_3.addFeatures(features_progressionpossibledesmassifsdacacias_3);
var lyr_progressionpossibledesmassifsdacacias_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_progressionpossibledesmassifsdacacias_3, 
                style: style_progressionpossibledesmassifsdacacias_3,
                popuplayertitle: 'progression possible des massifs d\'acacias',
                interactive: true,
    title: 'progression possible des massifs d\'acacias<br />\
    <img src="styles/legend/progressionpossibledesmassifsdacacias_3_0.png" /> progression à court terme<br />\
    <img src="styles/legend/progressionpossibledesmassifsdacacias_3_1.png" /> progression à moyen terme<br />\
    <img src="styles/legend/progressionpossibledesmassifsdacacias_3_2.png" /> progression à long terme<br />' });
var format_vignesmenacesparlesacacias_4 = new ol.format.GeoJSON();
var features_vignesmenacesparlesacacias_4 = format_vignesmenacesparlesacacias_4.readFeatures(json_vignesmenacesparlesacacias_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_vignesmenacesparlesacacias_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_vignesmenacesparlesacacias_4.addFeatures(features_vignesmenacesparlesacacias_4);
var lyr_vignesmenacesparlesacacias_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_vignesmenacesparlesacacias_4, 
                style: style_vignesmenacesparlesacacias_4,
                popuplayertitle: 'vignes menacées par les acacias',
                interactive: true,
    title: 'vignes menacées par les acacias<br />\
    <img src="styles/legend/vignesmenacesparlesacacias_4_0.png" /> fortement menacée<br />\
    <img src="styles/legend/vignesmenacesparlesacacias_4_1.png" /> moyennement menacée<br />\
    <img src="styles/legend/vignesmenacesparlesacacias_4_2.png" /> faible menace<br />' });
var format_vignesrecouvertes_5 = new ol.format.GeoJSON();
var features_vignesrecouvertes_5 = format_vignesrecouvertes_5.readFeatures(json_vignesrecouvertes_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_vignesrecouvertes_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_vignesrecouvertes_5.addFeatures(features_vignesrecouvertes_5);
var lyr_vignesrecouvertes_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_vignesrecouvertes_5, 
                style: style_vignesrecouvertes_5,
                popuplayertitle: 'vignes recouvertes',
                interactive: true,
                title: '<img src="styles/legend/vignesrecouvertes_5.png" /> vignes recouvertes'
            });
var format_pointdeconflit_6 = new ol.format.GeoJSON();
var features_pointdeconflit_6 = format_pointdeconflit_6.readFeatures(json_pointdeconflit_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_pointdeconflit_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_pointdeconflit_6.addFeatures(features_pointdeconflit_6);
var lyr_pointdeconflit_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_pointdeconflit_6, 
                style: style_pointdeconflit_6,
                popuplayertitle: 'point de conflit',
                interactive: true,
    title: 'point de conflit<br />\
    <img src="styles/legend/pointdeconflit_6_0.png" /> Surface menacée importante (> 0,20 ha, soit > 2 000 m²)<br />\
    <img src="styles/legend/pointdeconflit_6_1.png" /> Surface menacée moyenne (0,05 à 0,20 ha, soit 500 à 2 000 m²) <br />\
    <img src="styles/legend/pointdeconflit_6_2.png" /> Surface menacée faible (< 0,05 ha, soit < 500 m²) <br />' });
var format_lieudits_7 = new ol.format.GeoJSON();
var features_lieudits_7 = format_lieudits_7.readFeatures(json_lieudits_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_lieudits_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_lieudits_7.addFeatures(features_lieudits_7);
var lyr_lieudits_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_lieudits_7, 
                style: style_lieudits_7,
                popuplayertitle: 'lieu dits',
                interactive: false,
                title: '<img src="styles/legend/lieudits_7.png" /> lieu dits'
            });
var format_batiments_8 = new ol.format.GeoJSON();
var features_batiments_8 = format_batiments_8.readFeatures(json_batiments_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_batiments_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_batiments_8.addFeatures(features_batiments_8);
var lyr_batiments_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_batiments_8, 
                style: style_batiments_8,
                popuplayertitle: 'batiments',
                interactive: false,
                title: '<img src="styles/legend/batiments_8.png" /> batiments'
            });
var format_route_9 = new ol.format.GeoJSON();
var features_route_9 = format_route_9.readFeatures(json_route_9, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_route_9 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_route_9.addFeatures(features_route_9);
var lyr_route_9 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_route_9, 
                style: style_route_9,
                popuplayertitle: 'route',
                interactive: false,
                title: '<img src="styles/legend/route_9.png" /> route'
            });
var format_coursdeau_10 = new ol.format.GeoJSON();
var features_coursdeau_10 = format_coursdeau_10.readFeatures(json_coursdeau_10, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_coursdeau_10 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_coursdeau_10.addFeatures(features_coursdeau_10);
var lyr_coursdeau_10 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_coursdeau_10, 
                style: style_coursdeau_10,
                popuplayertitle: 'cours d\'eau',
                interactive: false,
                title: '<img src="styles/legend/coursdeau_10.png" /> cours d\'eau'
            });
var group_habillage = new ol.layer.Group({
                                layers: [lyr_lieudits_7,lyr_batiments_8,lyr_route_9,lyr_coursdeau_10,],
                                fold: 'open',
                                title: 'habillage'});
var group_archives = new ol.layer.Group({
                                layers: [],
                                fold: 'open',
                                title: 'archives'});

lyr_ortho20cm_0.setVisible(true);lyr_vignes_1.setVisible(true);lyr_massifdacacia_2.setVisible(false);lyr_progressionpossibledesmassifsdacacias_3.setVisible(false);lyr_vignesmenacesparlesacacias_4.setVisible(false);lyr_vignesrecouvertes_5.setVisible(false);lyr_pointdeconflit_6.setVisible(false);lyr_lieudits_7.setVisible(true);lyr_batiments_8.setVisible(true);lyr_route_9.setVisible(true);lyr_coursdeau_10.setVisible(true);
var layersList = [lyr_ortho20cm_0,lyr_vignes_1,lyr_massifdacacia_2,lyr_progressionpossibledesmassifsdacacias_3,lyr_vignesmenacesparlesacacias_4,lyr_vignesrecouvertes_5,lyr_pointdeconflit_6,group_habillage];
lyr_vignes_1.set('fieldAliases', {'fid': 'fid', 'cleabs': 'cleabs', 'date_d_apparition': 'date_d_apparition', 'date_de_confirmation': 'date_de_confirmation', 'methode_d_acquisition_planimetrique': 'methode_d_acquisition_planimetrique', 'precision_planimetrique': 'precision_planimetrique', 'nature': 'nature', 'sources': 'sources', 'identifiants_sources': 'identifiants_sources', 'date_creation': 'date_creation', 'date_modification': 'date_modification', 'surf(ha)': 'surf(ha)', });
lyr_massifdacacia_2.set('fieldAliases', {'id_massif': 'id_massif', 'annee_photo': 'annee_photo', 'date_obs': 'date_obs', 'observateur': 'observateur', 'remarques': 'remarques', 'uuid_massif': 'uuid_massif', 'nom_massif': 'nom_massif', 'methode_saisie': 'methode_saisie', 'surface': 'surface', });
lyr_progressionpossibledesmassifsdacacias_3.set('fieldAliases', {'id_niveau': 'id_niveau', 'niveau': 'niveau', 'distance_min_m': 'distance_min_m', 'distance_max_m': 'distance_max_m', });
lyr_vignesmenacesparlesacacias_4.set('fieldAliases', {'id': 'id', 'id_zone_vegetation': 'id_zone_vegetation', 'niveau': 'niveau', });
lyr_vignesrecouvertes_5.set('fieldAliases', {'id_zone_vegetation': 'id_zone_vegetation', 'm2_zone_vigne': 'm2_zone_vigne', 'm2_recouverts': 'm2_recouverts', 'pct_zone_envahie': 'pct_zone_envahie', });
lyr_pointdeconflit_6.set('fieldAliases', {'id_conflit': 'id_conflit', 'id_massif': 'id_massif', 'id_zone_vegetation': 'id_zone_vegetation', 'id_niveau': 'id_niveau', 'surf_exposee_m2': 'surf_exposee_m2', });
lyr_lieudits_7.set('fieldAliases', {'fid': 'fid', 'cleabs': 'cleabs', 'nature': 'nature', 'nature_detaillee': 'nature_detaillee', 'toponyme': 'toponyme', 'statut_du_toponyme': 'statut_du_toponyme', 'importance': 'importance', 'fictif': 'fictif', 'etat_de_l_objet': 'etat_de_l_objet', 'date_creation': 'date_creation', 'date_modification': 'date_modification', 'date_d_apparition': 'date_d_apparition', 'date_de_confirmation': 'date_de_confirmation', 'sources': 'sources', 'identifiants_sources': 'identifiants_sources', 'methode_d_acquisition_planimetrique': 'methode_d_acquisition_planimetrique', 'precision_planimetrique': 'precision_planimetrique', 'insee_commune': 'insee_commune', 'commune': 'commune', 'identifiant_voie_ban': 'identifiant_voie_ban', 'id_ban_odonyme': 'id_ban_odonyme', });
lyr_batiments_8.set('fieldAliases', {'fid': 'fid', 'cleabs': 'cleabs', 'nature': 'nature', 'usage_1': 'usage_1', 'usage_2': 'usage_2', 'construction_legere': 'construction_legere', 'etat_de_l_objet': 'etat_de_l_objet', 'date_creation': 'date_creation', 'date_modification': 'date_modification', 'date_d_apparition': 'date_d_apparition', 'date_de_confirmation': 'date_de_confirmation', 'sources': 'sources', 'identifiants_sources': 'identifiants_sources', 'methode_d_acquisition_planimetrique': 'methode_d_acquisition_planimetrique', 'methode_d_acquisition_altimetrique': 'methode_d_acquisition_altimetrique', 'precision_planimetrique': 'precision_planimetrique', 'precision_altimetrique': 'precision_altimetrique', 'nombre_de_logements': 'nombre_de_logements', 'nombre_d_etages': 'nombre_d_etages', 'materiaux_des_murs': 'materiaux_des_murs', 'materiaux_de_la_toiture': 'materiaux_de_la_toiture', 'hauteur': 'hauteur', 'altitude_minimale_sol': 'altitude_minimale_sol', 'altitude_minimale_toit': 'altitude_minimale_toit', 'altitude_maximale_toit': 'altitude_maximale_toit', 'altitude_maximale_sol': 'altitude_maximale_sol', 'origine_du_batiment': 'origine_du_batiment', 'appariement_fichiers_fonciers': 'appariement_fichiers_fonciers', 'identifiants_rnb': 'identifiants_rnb', });
lyr_route_9.set('fieldAliases', {'fid': 'fid', 'ID_RTE500': 'ID_RTE500', 'VOCATION': 'VOCATION', 'NB_CHAUSSE': 'NB_CHAUSSE', 'NB_VOIES': 'NB_VOIES', 'ETAT': 'ETAT', 'ACCES': 'ACCES', 'RES_VERT': 'RES_VERT', 'SENS': 'SENS', 'NUM_ROUTE': 'NUM_ROUTE', 'RES_EUROPE': 'RES_EUROPE', 'LONGUEUR': 'LONGUEUR', 'CLASS_ADM': 'CLASS_ADM', });
lyr_coursdeau_10.set('fieldAliases', {'fid': 'fid', 'cleabs': 'cleabs', 'code_hydrographique': 'code_hydrographique', 'toponyme': 'toponyme', 'statut_du_toponyme': 'statut_du_toponyme', 'importance': 'importance', 'date_creation': 'date_creation', 'date_modification': 'date_modification', 'date_d_apparition': 'date_d_apparition', 'date_de_confirmation': 'date_de_confirmation', 'sources': 'sources', 'identifiants_sources': 'identifiants_sources', 'statut': 'statut', 'influence_de_la_maree': 'influence_de_la_maree', 'caractere_permanent': 'caractere_permanent', 'commentaire_sur_l_objet_hydro': 'commentaire_sur_l_objet_hydro', });
lyr_vignes_1.set('fieldImages', {'fid': '', 'cleabs': '', 'date_d_apparition': '', 'date_de_confirmation': '', 'methode_d_acquisition_planimetrique': '', 'precision_planimetrique': '', 'nature': '', 'sources': '', 'identifiants_sources': '', 'date_creation': '', 'date_modification': '', 'surf(ha)': '', });
lyr_massifdacacia_2.set('fieldImages', {'id_massif': 'TextEdit', 'annee_photo': 'Range', 'date_obs': 'DateTime', 'observateur': 'TextEdit', 'remarques': 'TextEdit', 'uuid_massif': 'TextEdit', 'nom_massif': 'TextEdit', 'methode_saisie': 'TextEdit', 'surface': 'TextEdit', });
lyr_progressionpossibledesmassifsdacacias_3.set('fieldImages', {'id_niveau': 'Range', 'niveau': 'TextEdit', 'distance_min_m': 'Range', 'distance_max_m': 'Range', });
lyr_vignesmenacesparlesacacias_4.set('fieldImages', {'id': 'TextEdit', 'id_zone_vegetation': 'Range', 'niveau': 'TextEdit', });
lyr_vignesrecouvertes_5.set('fieldImages', {'id_zone_vegetation': '', 'm2_zone_vigne': '', 'm2_recouverts': '', 'pct_zone_envahie': '', });
lyr_pointdeconflit_6.set('fieldImages', {'id_conflit': 'TextEdit', 'id_massif': 'Range', 'id_zone_vegetation': 'Range', 'id_niveau': 'Range', 'surf_exposee_m2': 'TextEdit', });
lyr_lieudits_7.set('fieldImages', {'fid': '', 'cleabs': '', 'nature': '', 'nature_detaillee': '', 'toponyme': '', 'statut_du_toponyme': '', 'importance': '', 'fictif': '', 'etat_de_l_objet': '', 'date_creation': '', 'date_modification': '', 'date_d_apparition': '', 'date_de_confirmation': '', 'sources': '', 'identifiants_sources': '', 'methode_d_acquisition_planimetrique': '', 'precision_planimetrique': '', 'insee_commune': '', 'commune': '', 'identifiant_voie_ban': '', 'id_ban_odonyme': '', });
lyr_batiments_8.set('fieldImages', {'fid': '', 'cleabs': '', 'nature': '', 'usage_1': '', 'usage_2': '', 'construction_legere': '', 'etat_de_l_objet': '', 'date_creation': '', 'date_modification': '', 'date_d_apparition': '', 'date_de_confirmation': '', 'sources': '', 'identifiants_sources': '', 'methode_d_acquisition_planimetrique': '', 'methode_d_acquisition_altimetrique': '', 'precision_planimetrique': '', 'precision_altimetrique': '', 'nombre_de_logements': '', 'nombre_d_etages': '', 'materiaux_des_murs': '', 'materiaux_de_la_toiture': '', 'hauteur': '', 'altitude_minimale_sol': '', 'altitude_minimale_toit': '', 'altitude_maximale_toit': '', 'altitude_maximale_sol': '', 'origine_du_batiment': '', 'appariement_fichiers_fonciers': '', 'identifiants_rnb': '', });
lyr_route_9.set('fieldImages', {'fid': '', 'ID_RTE500': '', 'VOCATION': '', 'NB_CHAUSSE': '', 'NB_VOIES': '', 'ETAT': '', 'ACCES': '', 'RES_VERT': '', 'SENS': '', 'NUM_ROUTE': '', 'RES_EUROPE': '', 'LONGUEUR': '', 'CLASS_ADM': '', });
lyr_coursdeau_10.set('fieldImages', {'fid': '', 'cleabs': '', 'code_hydrographique': '', 'toponyme': '', 'statut_du_toponyme': '', 'importance': '', 'date_creation': '', 'date_modification': '', 'date_d_apparition': '', 'date_de_confirmation': '', 'sources': '', 'identifiants_sources': '', 'statut': '', 'influence_de_la_maree': '', 'caractere_permanent': '', 'commentaire_sur_l_objet_hydro': '', });
lyr_vignes_1.set('fieldLabels', {'fid': 'hidden field', 'cleabs': 'hidden field', 'date_d_apparition': 'hidden field', 'date_de_confirmation': 'hidden field', 'methode_d_acquisition_planimetrique': 'hidden field', 'precision_planimetrique': 'hidden field', 'nature': 'hidden field', 'sources': 'hidden field', 'identifiants_sources': 'hidden field', 'date_creation': 'hidden field', 'date_modification': 'hidden field', 'surf(ha)': 'hidden field', });
lyr_massifdacacia_2.set('fieldLabels', {'id_massif': 'hidden field', 'annee_photo': 'hidden field', 'date_obs': 'inline label - visible with data', 'observateur': 'hidden field', 'remarques': 'hidden field', 'uuid_massif': 'hidden field', 'nom_massif': 'hidden field', 'methode_saisie': 'hidden field', 'surface': 'inline label - visible with data', });
lyr_progressionpossibledesmassifsdacacias_3.set('fieldLabels', {'id_niveau': 'no label', 'niveau': 'inline label - visible with data', 'distance_min_m': 'header label - always visible', 'distance_max_m': 'header label - visible with data', });
lyr_vignesmenacesparlesacacias_4.set('fieldLabels', {'id': 'no label', 'id_zone_vegetation': 'no label', 'niveau': 'inline label - visible with data', });
lyr_vignesrecouvertes_5.set('fieldLabels', {'id_zone_vegetation': 'hidden field', 'm2_zone_vigne': 'hidden field', 'm2_recouverts': 'header label - visible with data', 'pct_zone_envahie': 'inline label - visible with data', });
lyr_pointdeconflit_6.set('fieldLabels', {'id_conflit': 'hidden field', 'id_massif': 'hidden field', 'id_zone_vegetation': 'hidden field', 'id_niveau': 'inline label - visible with data', 'surf_exposee_m2': 'inline label - visible with data', });
lyr_lieudits_7.set('fieldLabels', {'fid': 'hidden field', 'cleabs': 'hidden field', 'nature': 'hidden field', 'nature_detaillee': 'hidden field', 'toponyme': 'inline label - visible with data', 'statut_du_toponyme': 'hidden field', 'importance': 'hidden field', 'fictif': 'hidden field', 'etat_de_l_objet': 'hidden field', 'date_creation': 'hidden field', 'date_modification': 'hidden field', 'date_d_apparition': 'hidden field', 'date_de_confirmation': 'hidden field', 'sources': 'hidden field', 'identifiants_sources': 'hidden field', 'methode_d_acquisition_planimetrique': 'hidden field', 'precision_planimetrique': 'hidden field', 'insee_commune': 'hidden field', 'commune': 'hidden field', 'identifiant_voie_ban': 'hidden field', 'id_ban_odonyme': 'hidden field', });
lyr_batiments_8.set('fieldLabels', {'fid': 'no label', 'cleabs': 'no label', 'nature': 'no label', 'usage_1': 'no label', 'usage_2': 'no label', 'construction_legere': 'no label', 'etat_de_l_objet': 'no label', 'date_creation': 'no label', 'date_modification': 'no label', 'date_d_apparition': 'no label', 'date_de_confirmation': 'no label', 'sources': 'no label', 'identifiants_sources': 'no label', 'methode_d_acquisition_planimetrique': 'no label', 'methode_d_acquisition_altimetrique': 'no label', 'precision_planimetrique': 'no label', 'precision_altimetrique': 'no label', 'nombre_de_logements': 'no label', 'nombre_d_etages': 'no label', 'materiaux_des_murs': 'no label', 'materiaux_de_la_toiture': 'no label', 'hauteur': 'no label', 'altitude_minimale_sol': 'no label', 'altitude_minimale_toit': 'no label', 'altitude_maximale_toit': 'no label', 'altitude_maximale_sol': 'no label', 'origine_du_batiment': 'no label', 'appariement_fichiers_fonciers': 'no label', 'identifiants_rnb': 'no label', });
lyr_route_9.set('fieldLabels', {'fid': 'no label', 'ID_RTE500': 'no label', 'VOCATION': 'no label', 'NB_CHAUSSE': 'no label', 'NB_VOIES': 'no label', 'ETAT': 'no label', 'ACCES': 'no label', 'RES_VERT': 'no label', 'SENS': 'no label', 'NUM_ROUTE': 'no label', 'RES_EUROPE': 'no label', 'LONGUEUR': 'no label', 'CLASS_ADM': 'no label', });
lyr_coursdeau_10.set('fieldLabels', {'fid': 'hidden field', 'cleabs': 'hidden field', 'code_hydrographique': 'hidden field', 'toponyme': 'inline label - visible with data', 'statut_du_toponyme': 'hidden field', 'importance': 'hidden field', 'date_creation': 'hidden field', 'date_modification': 'hidden field', 'date_d_apparition': 'hidden field', 'date_de_confirmation': 'hidden field', 'sources': 'hidden field', 'identifiants_sources': 'hidden field', 'statut': 'hidden field', 'influence_de_la_maree': 'hidden field', 'caractere_permanent': 'hidden field', 'commentaire_sur_l_objet_hydro': 'hidden field', });
lyr_coursdeau_10.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});