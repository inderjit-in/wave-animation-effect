#include simplexNoise4d.glsl
attribute vec3 tangent;



uniform float uTime;
uniform float uUpperPosition;
uniform float uUpperTimeFrequency;
uniform float uUpperStrength;
uniform float uLowerPosition;
uniform float uLowerTimeFrequency;
uniform float uLowerStrength;

float getFlow(vec3 position){
    vec3 wrapedPosition = position;
    wrapedPosition += simplexNoise4d(vec4(position * uUpperPosition , uTime * uUpperTimeFrequency)) * uUpperStrength;
    return simplexNoise4d(vec4(wrapedPosition * uLowerPosition , uTime * uLowerTimeFrequency)) * uLowerStrength; 
}

void main(){
    vec3 bitangent = cross(tangent.xyz , normal);

    float shift = 0.07;
    vec3 A = csm_Position + shift * tangent.xyz;
    vec3 B = csm_Position - shift * bitangent;

    float flow = getFlow(csm_Position);
    csm_Position += flow * normal;

    A += getFlow(A) * normal;
    B += getFlow(B) * normal;

    vec3 shadowA = normalize(A - csm_Position);
    vec3 shadowB = normalize(B - csm_Position);

    csm_Normal = -cross(shadowA, shadowB);
}