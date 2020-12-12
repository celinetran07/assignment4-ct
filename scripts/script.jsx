"use strict";
/**
 * COMMENTSS
 * @author Celine Tran 
 * @version 2020-12
 */

function setup() {
    // render the form
    ReactDOM.render(<CityForm/>, document.querySelector('#form'))
}

class CityForm extends React.Component {
    constructor(props) {
        super(props)
        this.state = {
            city: "",  
            showError: false,
            showResult: false,
            errorMsg: '',
        }
        this.baseURL = "https://api.openweathermap.org/data/2.5/"
        this.key = "57a94a13019a7bdbb869bd10552d0ba3"
        this.iconUrl = "http://openweathermap.org/img/w/";
       

        this.handleChange = this.change.bind(this);
        this.handleSubmit = this.submit.bind(this);
    }

    change(e) {
        this.setState({ city: e.target.value })
        console.log(`change city to ${e.target.value}`)
        console.log("city is :"+ this.state.city)
    }
    submit(e) {
        e.preventDefault()
        console.log('fetch data ' + this.state.city)
        this.getInfo()
    }

 getInfo() {
   let url= `${this.baseURL}weather?q=${this.state.city}&units=metric&APPID=${this.key}`;

    fetch(url)
        .then(response => {
            if (response.status === 404) {
                throw new Error(`City not found`);
                
            }
             else if (response.ok) {
                return response.json();
            }
             else {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
        })
        .then(json => this.dataRender(json))
        .catch(e => this.errorRender(e));
}

errorRender(e){
    console.log("error "+e.message)
    this.setState({showError:true,showResult:false,errorMsg:e.message})
    console.log(this.state.showError)
   
}

dataRender(jsondata) {
    console.log(jsondata)
    this.setState({showError:false,showResult:true,})
    this.setState({ description: jsondata.weather[0].description, temp:Math.round(jsondata.main.temp), icon: jsondata.weather[0].icon})
}

render() {
    const styleResult = {
        display: this.state.showResult ? "block" : "none"}
const styleError = { 
           display: this.state.showError ? "block" : "none"}
           console.log(this.state.showError)
           console.log(this.state.errorMsg);
           console.log(this.iconUrl + this.state.icon+ ".png")
    return (
        <div>
        <form onSubmit={this.handleSubmit}>
                <label htmlFor="city" id="cityLabel">City: </label>
                <input type="text" id="cityInput" name="city" placeholder="Search..." onChange={this.handleChange} required/>
            <button type='submit' id="submit">Get Weather</button>
        </form>

            <div id="resultWeather" style={ styleResult }>
                <p id="des">description: {this.state.description} </p>
                <p id="temp">tempature: {this.state.temp}°C </p>
                <img src= {this.iconUrl + this.state.icon+".png"} alt="icon"/>
            </div>
   
            <div id="error" style={ styleError }>
                
                <p >Error: {this.state.errorMsg} </p>
            </div>
       </div>
        );
    }
}

setup()