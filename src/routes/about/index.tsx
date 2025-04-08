import { component$, useStyles$ } from "@builder.io/qwik";
import DSC09678_Original from '~/media/DSC09678_Original.jpg?jsx';
import aboutCss from './about.css?inline'

export default component$(() => {
  useStyles$(aboutCss);

    return <section class="section bright">
        <div class='image-wrapper'>
            <DSC09678_Original />
            <h3 class="container container-center hero-text">
                Glick Forestry's Story
            </h3> 
        </div>

        <div class="container container-center">
            <p>
                Our team is comprised of a husband and wife power couple! 
                <br/>
                Lucas was raised in Sisters, Oregon and experienced wildfires affects firsthand in his community. 
                He has 15 years of forestry experience and loves talking to landowners about trees and land management. 
                 His background comes from a BS in Forest Management from Oregon State University and is a certifitied Silverculterist. 
                
                <br/>
                Janelle is also no stranger to fuels management either, during college she worked at a Forest Fire Research lab and a BS in Biology from the University of Washington. 
                <br/>
                Together, they own property in the Columbia River Gorge and understand the priority of protecting property from the risk of wildfire in a fire prone ecosystem. 
                By living in fire prone communities, Janelle and Lucas have seen the impact that fire prepation can have for landowners. 
                They both share the desire to improve their communities saftey, preparedness and relisency to wildfires. 
                Recongizing the risk to their local communities, Lucas and Janelle started Glick Forestry to take steps to increase community preparedness. 
                <br/>
                We have all choosen to live with the risk of wildfire because 
                We all love living in Central Oregon and Columbia River Gorge areas fire prone areas
                
             
            </p>
        </div>
        </section>;
}); 