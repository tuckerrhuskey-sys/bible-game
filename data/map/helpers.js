// Short-hand for Geography / Map files (data/map/*.js).
//
// L(id, name, lat, lon, what, opts) is one place on the map.
//   lat, lon  where it is (decimal degrees). For sites whose location is debated, use the
//             most common identification and say so in opts.u.
//   what      [['What happened here', 'Genesis 12:6'], ...] in story order. Short, our own words.
//             Add a third value to set the era when the reference alone would get it wrong
//             (e.g. a psalm about the exile: ['...', 'Psalms 137:1', 'exile']).
//             The era of each line comes from its reference, so a place shows up in every era it
//             has a line for (Jerusalem in Kings, Gospels, Acts...).
//   opts:
//     k      a key place (used on Easy)
//     kind   'city' (default), 'mount', 'water', 'region', 'site'
//     r      for regions and seas: rough radius in km of the area to highlight
//     aka    other names it goes by, e.g. ['Luz']
//     names  { eraId: 'Name in that era' }, e.g. Jerusalem is 'Jebus' in the judges' time
//     modern where it is today (country or territory), shown with the modern-names toggle
//     u      a note when the location is uncertain
//     p      extra people ids (people whose profile lists the place are linked automatically)
//     m      extra names to match in people profiles only, never shown (e.g. 'Jerusalem temple')
//     nopin  leave it out of Pin the Place (a debated site, or one inside another place)
export const L = (id, name, lat, lon, what, o = {}) => ({
  id, name, lat, lon, what, k: !!o.k, kind: o.kind || 'city', r: o.r || 0, aka: o.aka || [], names: o.names || {},
  modern: o.modern || '', u: o.u || '', p: o.p || [], m: o.m || [], nopin: !!o.nopin,
});

// J(id, era, name, intro, stops) is one journey for Trace the Journey.
//   stops  [['placeId', 'What happened there', 'Ref'], ...] in order; the first is the start.
export const J = (id, era, name, intro, stops) => ({ id, era, name, intro, stops });
