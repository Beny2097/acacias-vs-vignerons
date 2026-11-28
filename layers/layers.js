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

        var lyr_ortho2014_1 = new ol.layer.Tile({
            'title': 'ortho2014',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://data.geopf.fr/wmts?SERVICE=WMTS&REQUEST=GetTile&VERSION=1.0.0&LAYER=ORTHOIMAGERY.ORTHOPHOTOS2014&STYLE=normal&TILEMATRIXSET=PM&FORMAT=image/jpeg&TILEMATRIX={z}&TILEROW={y}&TILECOL={x}'
            })
        });
var format_vignes_2 = new ol.format.GeoJSON();
var features_vignes_2 = format_vignes_2.readFeatures(json_vignes_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_vignes_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_vignes_2.addFeatures(features_vignes_2);
var lyr_vignes_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_vignes_2, 
                style: style_vignes_2,
                popuplayertitle: 'vignes',
                interactive: false,
                title: '<img src="styles/legend/vignes_2.png" /> vignes'
            });
var format_massifdacacia_3 = new ol.format.GeoJSON();
var features_massifdacacia_3 = format_massifdacacia_3.readFeatures(json_massifdacacia_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_massifdacacia_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_massifdacacia_3.addFeatures(features_massifdacacia_3);
var lyr_massifdacacia_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_massifdacacia_3, 
                style: style_massifdacacia_3,
                popuplayertitle: 'massif d\' acacia',
                interactive: true,
    title: 'massif d\' acacia<br />\
    <img src="styles/legend/massifdacacia_3_0.png" /> 2014<br />\
    <img src="styles/legend/massifdacacia_3_1.png" /> 2026<br />' });
var format_progressionpossibledesmassifsdacacias_4 = new ol.format.GeoJSON();
var features_progressionpossibledesmassifsdacacias_4 = format_progressionpossibledesmassifsdacacias_4.readFeatures(json_progressionpossibledesmassifsdacacias_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_progressionpossibledesmassifsdacacias_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_progressionpossibledesmassifsdacacias_4.addFeatures(features_progressionpossibledesmassifsdacacias_4);
var lyr_progressionpossibledesmassifsdacacias_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_progressionpossibledesmassifsdacacias_4, 
                style: style_progressionpossibledesmassifsdacacias_4,
                popuplayertitle: 'progression possible des massifs d\'acacias',
                interactive: true,
    title: 'progression possible des massifs d\'acacias<br />\
    <img src="styles/legend/progressionpossibledesmassifsdacacias_4_0.png" /> progression à court terme<br />\
    <img src="styles/legend/progressionpossibledesmassifsdacacias_4_1.png" /> progression à moyen terme<br />\
    <img src="styles/legend/progressionpossibledesmassifsdacacias_4_2.png" /> progression à long terme<br />' });
var format_vignesmenacesparlesacacias_5 = new ol.format.GeoJSON();
var features_vignesmenacesparlesacacias_5 = format_vignesmenacesparlesacacias_5.readFeatures(json_vignesmenacesparlesacacias_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_vignesmenacesparlesacacias_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_vignesmenacesparlesacacias_5.addFeatures(features_vignesmenacesparlesacacias_5);
var lyr_vignesmenacesparlesacacias_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_vignesmenacesparlesacacias_5, 
                style: style_vignesmenacesparlesacacias_5,
                popuplayertitle: 'vignes menacées par les acacias',
                interactive: true,
    title: 'vignes menacées par les acacias<br />\
    <img src="styles/legend/vignesmenacesparlesacacias_5_0.png" /> fortement menacée<br />\
    <img src="styles/legend/vignesmenacesparlesacacias_5_1.png" /> moyennement menacée<br />\
    <img src="styles/legend/vignesmenacesparlesacacias_5_2.png" /> faible menace<br />' });
var format_vignesrecouvertes_6 = new ol.format.GeoJSON();
var features_vignesrecouvertes_6 = format_vignesrecouvertes_6.readFeatures(json_vignesrecouvertes_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_vignesrecouvertes_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_vignesrecouvertes_6.addFeatures(features_vignesrecouvertes_6);
var lyr_vignesrecouvertes_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_vignesrecouvertes_6, 
                style: style_vignesrecouvertes_6,
                popuplayertitle: 'vignes recouvertes',
                interactive: true,
                title: '<img src="styles/legend/vignesrecouvertes_6.png" /> vignes recouvertes'
            });
var format_pointdeconflit_7 = new ol.format.GeoJSON();
var features_pointdeconflit_7 = format_pointdeconflit_7.readFeatures(json_pointdeconflit_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_pointdeconflit_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_pointdeconflit_7.addFeatures(features_pointdeconflit_7);
var lyr_pointdeconflit_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_pointdeconflit_7, 
                style: style_pointdeconflit_7,
                popuplayertitle: 'point de conflit',
                interactive: true,
    title: 'point de conflit<br />\
    <img src="styles/legend/pointdeconflit_7_0.png" /> Surface menacée importante (> 0,20 ha, soit > 2 000 m²)<br />\
    <img src="styles/legend/pointdeconflit_7_1.png" /> Surface menacée moyenne (0,05 à 0,20 ha, soit 500 à 2 000 m²) <br />\
    <img src="styles/legend/pointdeconflit_7_2.png" /> Surface menacée faible (< 0,05 ha, soit < 500 m²) <br />' });
var group_habillage = new ol.layer.Group({
                                layers: [],
                                fold: 'open',
                                title: 'habillage'});
var group_archives = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'archives'});

lyr_ortho20cm_0.setVisible(true);lyr_ortho2014_1.setVisible(false);lyr_vignes_2.setVisible(true);lyr_massifdacacia_3.setVisible(true);lyr_progressionpossibledesmassifsdacacias_4.setVisible(true);lyr_vignesmenacesparlesacacias_5.setVisible(true);lyr_vignesrecouvertes_6.setVisible(true);lyr_pointdeconflit_7.setVisible(true);
var layersList = [lyr_ortho20cm_0,lyr_ortho2014_1,lyr_vignes_2,lyr_massifdacacia_3,lyr_progressionpossibledesmassifsdacacias_4,lyr_vignesmenacesparlesacacias_5,lyr_vignesrecouvertes_6,lyr_pointdeconflit_7];
lyr_vignes_2.set('fieldAliases', {'fid': 'fid', 'cleabs': 'cleabs', 'date_d_apparition': 'date_d_apparition', 'date_de_confirmation': 'date_de_confirmation', 'methode_d_acquisition_planimetrique': 'methode_d_acquisition_planimetrique', 'precision_planimetrique': 'precision_planimetrique', 'nature': 'nature', 'sources': 'sources', 'identifiants_sources': 'identifiants_sources', 'date_creation': 'date_creation', 'date_modification': 'date_modification', 'surf(ha)': 'surf(ha)', });
lyr_massifdacacia_3.set('fieldAliases', {'id_massif': 'id_massif', 'annee_photo': 'annee_photo', 'date_obs': 'date_obs', 'observateur': 'observateur', 'remarques': 'remarques', 'uuid_massif': 'uuid_massif', 'nom_massif': 'nom_massif', 'methode_saisie': 'methode_saisie', 'surface': 'surface', });
lyr_progressionpossibledesmassifsdacacias_4.set('fieldAliases', {'id_niveau': 'id_niveau', 'niveau': 'niveau', 'distance_min_m': 'distance_min_m', 'distance_max_m': 'distance_max_m', });
lyr_vignesmenacesparlesacacias_5.set('fieldAliases', {'id': 'id', 'id_zone_vegetation': 'id_zone_vegetation', 'niveau': 'niveau', });
lyr_vignesrecouvertes_6.set('fieldAliases', {'id_zone_vegetation': 'id_zone_vegetation', 'm2_zone_vigne': 'm2_zone_vigne', 'm2_recouverts': 'm2_recouverts', 'pct_zone_envahie': 'pct_zone_envahie', });
lyr_pointdeconflit_7.set('fieldAliases', {'id_conflit': 'id_conflit', 'id_massif': 'id_massif', 'id_zone_vegetation': 'id_zone_vegetation', 'id_niveau': 'id_niveau', 'surf_exposee_m2': 'surf_exposee_m2', });
lyr_vignes_2.set('fieldImages', {'fid': '', 'cleabs': '', 'date_d_apparition': '', 'date_de_confirmation': '', 'methode_d_acquisition_planimetrique': '', 'precision_planimetrique': '', 'nature': '', 'sources': '', 'identifiants_sources': '', 'date_creation': '', 'date_modification': '', 'surf(ha)': '', });
lyr_massifdacacia_3.set('fieldImages', {'id_massif': 'TextEdit', 'annee_photo': 'Range', 'date_obs': 'DateTime', 'observateur': 'TextEdit', 'remarques': 'TextEdit', 'uuid_massif': 'TextEdit', 'nom_massif': 'TextEdit', 'methode_saisie': 'TextEdit', 'surface': 'TextEdit', });
lyr_progressionpossibledesmassifsdacacias_4.set('fieldImages', {'id_niveau': 'Range', 'niveau': 'TextEdit', 'distance_min_m': 'Range', 'distance_max_m': 'Range', });
lyr_vignesmenacesparlesacacias_5.set('fieldImages', {'id': 'TextEdit', 'id_zone_vegetation': 'Range', 'niveau': 'TextEdit', });
lyr_vignesrecouvertes_6.set('fieldImages', {'id_zone_vegetation': '', 'm2_zone_vigne': '', 'm2_recouverts': '', 'pct_zone_envahie': '', });
lyr_pointdeconflit_7.set('fieldImages', {'id_conflit': 'TextEdit', 'id_massif': 'Range', 'id_zone_vegetation': 'Range', 'id_niveau': 'Range', 'surf_exposee_m2': 'TextEdit', });
lyr_vignes_2.set('fieldLabels', {'fid': 'hidden field', 'cleabs': 'hidden field', 'date_d_apparition': 'hidden field', 'date_de_confirmation': 'hidden field', 'methode_d_acquisition_planimetrique': 'hidden field', 'precision_planimetrique': 'hidden field', 'nature': 'hidden field', 'sources': 'hidden field', 'identifiants_sources': 'hidden field', 'date_creation': 'hidden field', 'date_modification': 'hidden field', 'surf(ha)': 'hidden field', });
lyr_massifdacacia_3.set('fieldLabels', {'id_massif': 'no label', 'annee_photo': 'no label', 'date_obs': 'inline label - visible with data', 'observateur': 'no label', 'remarques': 'no label', 'uuid_massif': 'no label', 'nom_massif': 'no label', 'methode_saisie': 'no label', 'surface': 'inline label - visible with data', });
lyr_progressionpossibledesmassifsdacacias_4.set('fieldLabels', {'id_niveau': 'no label', 'niveau': 'inline label - visible with data', 'distance_min_m': 'no label', 'distance_max_m': 'no label', });
lyr_vignesmenacesparlesacacias_5.set('fieldLabels', {'id': 'no label', 'id_zone_vegetation': 'no label', 'niveau': 'inline label - visible with data', });
lyr_vignesrecouvertes_6.set('fieldLabels', {'id_zone_vegetation': 'no label', 'm2_zone_vigne': 'no label', 'm2_recouverts': 'header label - visible with data', 'pct_zone_envahie': 'inline label - visible with data', });
lyr_pointdeconflit_7.set('fieldLabels', {'id_conflit': 'no label', 'id_massif': 'no label', 'id_zone_vegetation': 'no label', 'id_niveau': 'inline label - visible with data', 'surf_exposee_m2': 'inline label - visible with data', });
lyr_pointdeconflit_7.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});