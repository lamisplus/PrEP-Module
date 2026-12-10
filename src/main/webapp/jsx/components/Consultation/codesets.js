/**
 * Live regimen / lookup fetching for PrEP forms.
 *
 * Everything here is backed by the application-codesets API; there are no
 * hardcoded codeset lists. Regimen items use { id, regimen, code } and lookup
 * items use { code, display } to match the API contract.
 */

import axios from "axios";
import { token, url as baseUrl } from "../../../api";

// ---------------------------------------------------------------------------
// Live regimen fetching from the application-codesets API
// ---------------------------------------------------------------------------
//
// The "Injectibles vs Orals" filter is derived from the canonical code
// (Cabotegravir/Lenacapavir → injectibles), since the codeset itself doesn't
// expose that classification.

const INJECTIBLE_CODE_FRAGMENTS = ["CABOTEGRAVIR", "LENACAPAVIR"];

// The Ring PrEP type maps to the Dapivirine vaginal ring regimen. Match on the
// name fragment (the spec also wrote it "dapvirine") so it keeps working once
// the real code lands in the codeset.
const RING_REGIMEN_FRAGMENTS = ["DAPIVIRINE", "DAPVIRINE"];

function containsAnyFragment(text, fragments) {
  if (!text) return false;
  const upper = String(text).toUpperCase();
  return fragments.some(frag => upper.includes(frag));
}

function isInjectibleCode(code) {
  return containsAnyFragment(code, INJECTIBLE_CODE_FRAGMENTS);
}

export function isRingRegimen(regimen) {
  if (!regimen) return false;
  return (
    containsAnyFragment(regimen.code, RING_REGIMEN_FRAGMENTS) ||
    containsAnyFragment(regimen.regimen, RING_REGIMEN_FRAGMENTS) ||
    containsAnyFragment(regimen.display, RING_REGIMEN_FRAGMENTS)
  );
}

export function getRingRegimens(regimens) {
  return (regimens || []).filter(isRingRegimen);
}

function typesForCode(code) {
  if (isInjectibleCode(code)) return ["PREP_TYPE_INJECTIBLES"];
  if (containsAnyFragment(code, RING_REGIMEN_FRAGMENTS)) return ["PREP_TYPE_RING"];
  return ["PREP_TYPE_ORAL"];
}

async function fetchRegimenCodesetGroup(group) {
  try {
    const res = await axios.get(
      `${baseUrl}application-codesets/v2/codeSets?codes=${encodeURIComponent(group)}`,
      { headers: { Authorization: `Bearer ${token}` } }
    );
    const rows = res?.data?.[group];
    if (!Array.isArray(rows) || rows.length === 0) return null;
    return rows.map(r => ({
      id: r.id,
      regimen: r.display,
      code: r.code,
      types: typesForCode(r.code),
    }));
  } catch (_err) {
    return null;
  }
}

function stripInternal(list) {
  return list.map(({ types, enrollmentType, ...rest }) => rest);
}

export async function fetchPrepRegimens() {
  const live = await fetchRegimenCodesetGroup("PREP_REGIMEN");
  return live ? stripInternal(live) : [];
}

export async function fetchPrepRegimenByType(prepType) {
  const all = await fetchPrepRegimens();
  if (prepType === "PREP_TYPE_RING") {
    return getRingRegimens(all);
  }
  return all.filter(r => (r.types || typesForCode(r.code)).includes(prepType));
}

export async function fetchPepRegimens() {
  const live = await fetchRegimenCodesetGroup("PEP_REGIMEN");
  return live ? live.map(r => ({ value: r.code, label: r.regimen })) : [];
}

export async function fetchCabLaRefillDurations() {
  const group = "DURATION_OF_CAB-LA_INJECTABLE_REFILL";
  try {
    const res = await axios.get(
      `${baseUrl}application-codesets/v2/codeSets?codes=${encodeURIComponent(group)}`,
      { headers: { Authorization: `Bearer ${token}` } }
    );
    const rows = res?.data?.[group];
    return Array.isArray(rows)
      ? rows.map(r => ({ code: r.code, display: r.display }))
      : [];
  } catch (_err) {
    return [];
  }
}
